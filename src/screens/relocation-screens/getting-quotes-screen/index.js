// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  AppState,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import MapView, {PROVIDER_GOOGLE} from 'react-native-maps';
import {RFValue} from 'react-native-responsive-fontsize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import database from '@react-native-firebase/database';
import {
  initPaymentSheet,
  presentPaymentSheet,
} from '@stripe/stripe-react-native';
import {connect, useDispatch, useSelector} from 'react-redux';
import KeepAwake from '@sayem314/react-native-keep-awake';
import moment from 'moment';
import {CommonActions} from '@react-navigation/native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {TouchableOpacity} from 'react-native-gesture-handler';
import axios from 'axios';
// Constants
import {AppColor} from '../../../constants/Colors';
import {AppImages} from '../../../assets/Images';
const {width} = Dimensions.get('screen');
import fonts from '../../../constants/fonts';
import {BASEURL, ENDPOINTS, Path_Firebase} from '../../../config/Config';
import screen_routes from '../../../config/screen_routes';
import mapStyle from '../../../constants/mapsstyles';
const END_TIME = 'endDuration_Relocation';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
let appStateListener = null;
// Helpers
import {fetchPaymentSheetParams} from '../../../utils/payments';
import {axiosHandleError} from '../../../utils/helperFunctions';
import {setCouponInUse} from '../../../redux/actions/userActions';
// Components
import TopBar from '../../../components/top-bar-header';
import CheckQuotesFlatListItem from '../../../components/quote-item-card';
import TimerView from '../../../components/timer-getting-quotes';
import Loader from '../../../components/loader';
const relocationQuotesRef = database().ref(
  `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_quotes`,
);

const RelocateNowGettingQuotesScreen = ({
  navigation,
  route,
  location,
  userData,
}) => {
  const {request, mongoDbId} = route.params;
  const dispatch = useDispatch();
  const couponDetails = useSelector(state => state.userReducer?.couponInUse);
  const mapViewRef = useRef();
  const [loading, setLoading] = useState(false);
  const [quotes, setQuotes] = useState([]);
  const [startTimer, setStartTimer] = useState(false);
  // const [duration, setDuration] = useState(50)
  const [duration, setDuration] = useState(600);
  const [makingPayment, setMakingPayment] = useState(false);
  const onStartTimer = async () => {
    // await AsyncStorage.setItem(END_TIME, JSON.stringify(moment().add(50, "seconds").unix()))
    await AsyncStorage.setItem(
      END_TIME,
      JSON.stringify(moment().add(600, 'seconds').unix()),
    );
    setStartTimer(true);
  };
  const onTimeOut = () => {
    setLoading(true);
    const url = `${BASEURL}${ENDPOINTS.EXPIRE_RELOCATE_NOW_REQUEST}${mongoDbId}/${request}`;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(async response => {
        await AsyncStorage.multiRemove([
          screen_routes.relocation_now_request,
          screen_routes.relocation_now_object,
          END_TIME,
        ]);
        Alert.alert('Time Out', 'Sorry, your request has timed out', [
          {
            text: 'OK',
          },
        ]);
        setLoading(false);
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: RouteNames.dashboard,
              },
            ],
          }),
        );
      })
      .catch(error => {
        axiosHandleError(error, 'An error occured while timing out');
        setLoading(false);
      });
  };
  const addNewQuote = async (id, newQuote) => {
    if (newQuote.status === 'pending') {
      const url = BASEURL + ENDPOINTS.GET_USER + newQuote.driverId;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        })
        .then(response => {
          const object = {
            id: id,
            quote: newQuote,
            driver: response.data,
          };
          setQuotes(oldArray => [object, ...oldArray]);
        })
        .catch(error => {});
    }
  };
  const removeQuoteFromList = index => {
    const items = [...quotes];
    items.splice(index, 1);
    setQuotes(items);
  };
  const driverQuoteCancelCheck = async (item, index) => {
    return new Promise(async (resolve, reject) => {
      let quotes_update = await database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_quotes/${
            item.id
          }`,
        )
        .once('value');
      if (quotes_update.toJSON().status === 'Cancelled') {
        removeQuoteFromList(index);
        setStartTimer(true);
        setLoading(false);
        alert('Driver has decided to cancel their quote');
        resolve(false);
      } else {
        resolve(true);
      }
    });
  };
  const onAcceptQuotePress = async (item, index) => {
    setStartTimer(false);
    if (await driverQuoteCancelCheck(item, index)) {
      try {
        setLoading(true);
        const userStr = await AsyncStorage.getItem('user');
        const token = await AsyncStorage.getItem('token');
        const {email} = userData.user;
        const {data} = await fetchPaymentSheetParams(email);
        const {error} = await initPaymentSheet({
          merchantDisplayName: 'Winchit',
          customerId: data.customer,
          customerEphemeralKeySecret: data.ephemeralKey,
          setupIntentClientSecret: data.setupIntent,
          merchantCountryCode: 'GB',
        });
        if (error) {
          setLoading(false);
          alert('An error occured while making payment\nPlease try again');
        } else {
          if (await driverQuoteCancelCheck(item, index)) {
            const {error} = await presentPaymentSheet();
            const {data} = await presentPaymentSheet().then(() => {
              console.log('data of payment sheet', data);
            });
            if (error) {
              setLoading(false);
              if (error.code !== 'Canceled') {
                alert(
                  'An error occured while making payment\nPlease try again',
                );
              }
            } else {
              if (await driverQuoteCancelCheck(item, index)) {
                setMakingPayment(true);
                const url = `${BASEURL}${ENDPOINTS.ACCEPT_RELOCATION_QUOTE}/${item.quote._id}/${item.id}/${request}`;
                axios
                  .post(
                    url,
                    {coupon_code: couponDetails?.code},
                    {headers: {Authorization: `Bearer ${userData.token}`}},
                  )
                  .then(async response => {
                    console.log(response.data, 'response.data');
                    const object = {
                      quote: response.data.quote,
                      item: {id: item.id, ...item.quote},
                      driver: item.driver,
                    };
                    await AsyncStorage.removeItem(END_TIME);
                    await AsyncStorage.setItem(
                      screen_routes.relocation_now_request,
                      '2',
                    );
                    await AsyncStorage.setItem(
                      screen_routes.relocation_now_object,
                      JSON.stringify(object),
                    );
                    appStateListener.remove();
                    setLoading(false);
                    setStartTimer(false);
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 0,
                        routes: [
                          {
                            name: RouteNames.relocateNowNavigationScreen,
                            params: object,
                          },
                        ],
                      }),
                    );
                  })
                  .catch(error => {
                    axiosHandleError(
                      error,
                      'An error occured while accepting the request\nPlease try again',
                    );
                  });
              }
            }
          }
        }
      } catch (error) {
        setLoading(false);
        axiosHandleError(
          error,
          'An error occured while accepting the request\nPlease try again',
        );
      }
    }
  };
  const onRejectQuotePress = async (index, item) => {
    const url = `${BASEURL}${ENDPOINTS.REJECT_RELOCATION_QUOTE}/${item.quote._id}/${item.id}`;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(response => {
        const items = [...quotes];
        items.splice(index, 1);
        setQuotes(items);
      })
      .catch(error => {
        alert('An error occured while rejecting the quote\nPlease try again');
      });
  };
  const cancelRequest = async () => {
    try {
      setLoading(true);
      setStartTimer(false);
      if (mongoDbId) {
        let url = `${BASEURL}${ENDPOINTS.CANCEL_RELOCATE_REQUEST}/${mongoDbId}/${request}`;
        axios
          .get(url, {
            headers: {
              Authorization: `Bearer ${userData.token}`,
            },
          })
          .then(async response => {
            await AsyncStorage.multiRemove([
              screen_routes.relocation_now_request,
              screen_routes.relocation_now_object,
              screen_routes.relocation_request_object_id,
              screen_routes.relocation_request_time,
              END_TIME,
            ]);
            setLoading(false);
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: RouteNames.dashboard,
                  },
                ],
              }),
            );
          })
          .catch(error => {
            axiosHandleError(
              error,
              'An error occured while cancelling the request\nPlease try again later',
            );
            alert(
              'An error occured while cancelling the request\nPlease try again later',
            );
          });
      }
    } catch (error) {}
  };
  const onCancelRequestPress = () => {
    Alert.alert('Cancel Winch', 'Are you sure you want to cancel the winch?', [
      {
        text: 'Yes',
        onPress: () => cancelRequest(),
      },
      {
        text: 'No',
      },
    ]);
  };
  const animationToRegion = () => {
    const {latitude, longitude} = location.location;
    mapViewRef.current.animateToRegion(
      {
        latitude: latitude,
        longitude: longitude,
        longitudeDelta: 0.1,
        latitudeDelta: 0.1,
      },
      1000,
    );
  };
  const onBackButtonPress = () => {
    Alert.alert('Cancel Winch', 'Are you sure you want to cancel the winch?', [
      {
        text: 'Yes',
        onPress: () => cancelRequest(),
      },
      {
        text: 'No',
        style: 'cancel',
      },
    ]);
  };
  const getDurationData = async () => {
    const value = await AsyncStorage.getItem(END_TIME);
    if (value == null) {
      onStartTimer();
    } else {
      if (value - moment().unix() < 0) {
        onTimeOut();
      } else {
        setDuration(parseInt(value) - moment().unix());
        setStartTimer(true);
      }
    }
  };
  const handleAppStateChange = async state => {
    if (state == 'active' && makingPayment == false) {
      getDurationData();
    }
  };
  const getCouponDetails = async () => {
    try {
      setLoading(true);
      const coupon = await AsyncStorage.getItem('inUseCoupon');
      if (coupon != null && coupon != undefined) {
        const {data} = await axios.post(
          BASEURL + ENDPOINTS.GET_DISCOUNT_CODE_DETAILS,
          {code: JSON.parse(coupon).code},
          {headers: {Authorization: `Bearer ${userData.token}`}},
        );
        if (data?.status == false) {
          await AsyncStorage.removeItem('inUseCoupon');
          dispatch(setCouponInUse(null));
          alert(
            'The applied coupon code is invalid.\nTry another discount code',
          );
        } else dispatch(setCouponInUse(data.coupon));
      }
      setLoading(false);
    } catch (error) {
      dispatch(setCouponInUse(null));
      setLoading(false);
      axiosHandleError(
        error,
        'An error occured while getting coupon details.\nPlease relaunch the app.',
      );
    }
  };
  useEffect(() => {
    getCouponDetails();
    getDurationData();
    // animationToRegion()
    const quotesListener = relocationQuotesRef.on('child_added', snapshot => {
      if (true) {
        const newQuote = snapshot.toJSON();
        if (newQuote.relocateRequestId == request) {
          addNewQuote(snapshot.key, newQuote);
        }
      }
    });
    appStateListener = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => {
      relocationQuotesRef.off('child_added', quotesListener);
      appStateListener.remove();
    };
  }, []);
  return (
    <View>
      <KeepAwake />
      <Loader isLoading={loading} top={responsiveHeight(40)} />
      <MapView
        trackViewChanges={false}
        provider={PROVIDER_GOOGLE}
        customMapStyle={mapStyle}
        initialRegion={{
          latitude: location.location.latitude,
          longitude: location.location.longitude,
          longitudeDelta: 0.1,
          latitudeDelta: 0.1,
        }}
        showsUserLocation={true}
        showsMyLocationButton={false}
        loadingIndicatorColor={AppColor.defaultBackground}
        loadingEnabled={true}
        style={{
          height: '100%',
          width: width,
        }}
        ref={mapViewRef}
      />
      <View style={styles.mainView}>
        <TopBar
          buttonPress={onBackButtonPress}
          buttonIcon={AppImages.backCircle}
          showVehicles={false}
          nav={navigation}
          onMyLocationPress={animationToRegion}
        />
      </View>
      <View style={styles.showMain}>
        <View style={styles.rideDetailsContainer2}>
          <View
            style={[
              styles.headerStatusContainer,
              {justifyContent: 'flex-start'},
            ]}>
            <Image source={AppImages.handshake} style={styles.infoImg} />
            <Text
              style={{
                color: '#47B275',
                fontSize: RFValue(12),
                // fontFamily: fonts.regular,
                maxWidth: responsiveWidth(75),
                textAlign: 'left',
                padding: responsiveWidth(1),
                marginLeft: 1,
              }}>
              {
                "We've got your back! Your payment is only sent to the driver once you're happy with the job completion and provide a 4-digit pin."
              }
            </Text>
          </View>
        </View>
        <Text style={styles.text}>Please wait whilst we get your quotes</Text>
        <Image source={AppImages.timer} style={styles.timerGif} />
        <TimerView
          duration={duration}
          start={startTimer}
          timeout_Function={onTimeOut}
        />
        <FlatList
          showsVerticalScrollIndicator={false}
          data={quotes}
          style={{width: width, maxHeight: responsiveHeight(32)}}
          keyboardShouldPersistTaps={'always'}
          renderItem={({item, index}) => {
            return (
              <CheckQuotesFlatListItem
                item={item.quote}
                driver={item.driver}
                index={index}
                isLoading={loading}
                onAccept={() => onAcceptQuotePress(item, index)}
                onReject={() => onRejectQuotePress(index, item)}
                couponDetails={couponDetails}
              />
            );
          }}
        />
        <TouchableOpacity
          style={[styles.button, {alignSelf: 'center'}]}
          onPress={onCancelRequestPress}>
          <Text
            style={{
              color: '#fff',
              fontSize: RFValue(14),
              fontFamily: fonts.bold,
              alignSelf: 'center',
            }}>
            Cancel Winch
          </Text>
        </TouchableOpacity>
        {couponDetails && (
          <View style={styles.couponAppliedContainer}>
            <Text style={styles.couponCodeText}>
              {couponDetails?.code}{' '}
              <Text style={styles.couponCodeAppliedText}>
                Discount Code Applied{' '}
              </Text>
              <Text
                style={styles.removeCodeText}
                onPress={() => {
                  Alert.alert(
                    'Alert',
                    'Are you sure you want to remove the discount code?',
                    [
                      {
                        text: 'No',
                      },
                      {
                        text: 'Yes',
                        onPress: async () => {
                          await AsyncStorage.removeItem('inUseCoupon');
                          dispatch(setCouponInUse(null));
                        },
                      },
                    ],
                  );
                }}>
                Remove Code
              </Text>
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};
const mapStateToProps = state => {
  return {
    userData: state.userReducer,
    vechiles: state.vechileReducer,
    location: state.locationReducer,
  };
};
const actions = {};
export default connect(
  mapStateToProps,
  actions,
)(RelocateNowGettingQuotesScreen);
