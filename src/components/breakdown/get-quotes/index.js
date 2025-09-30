import React, {useEffect, useState} from 'react';
import {
  Text,
  Image,
  View,
  Dimensions,
  AppState,
  FlatList,
  Alert,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppImages} from '../../../assets/Images';
const {height, width} = Dimensions.get('screen');
import {AppColor} from '../../../constants/Colors';
import {RFValue} from 'react-native-responsive-fontsize';
import Button from '../../../components/button-custom';
import database from '@react-native-firebase/database';
import {BASEURL, ENDPOINTS} from '../../../config/Config';
import {fetchPaymentSheetParams} from '../../../utils/payments';
import {CommonActions} from '@react-navigation/native';
import CheckQuotesFlatListItem from '../../quote-item-card';
import {
  initPaymentSheet,
  presentPaymentSheet,
} from '@stripe/stripe-react-native';
import screen_routes from '../../../config/screen_routes';
import {Path_Firebase} from '../../../config/Config';
import TimerView from '../../../components/timer-getting-quotes';
import moment from 'moment';
import axios from 'axios';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
import {axiosHandleError} from '../../../utils/helperFunctions';
import {useDispatch, useSelector} from 'react-redux';
import {setCouponInUse} from '../../../redux/actions/userActions';
import * as Animatable from 'react-native-animatable';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const END_TIME = 'endDuration';
const BreakdownGetQuotes = ({
  onTimeOut,
  navigation,
  onCancel,
  onBackPress,
  myBookingId,
  animation,
  token,
  user,
  onLayout,
}) => {
  const dispatch = useDispatch();
  const couponDetails = useSelector(state => state.userReducer?.couponInUse);
  const [quotes, setQuotes] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const [start, setStart] = useState(true);
  const [duration, setDuration] = useState(600);
  const [makingPayment, setMakingPayment] = useState(false);
  const onStartTimer = async () => {
    // await AsyncStorage.setItem(END_TIME, JSON.stringify(moment().add(50, "seconds").unix()))
    await AsyncStorage.setItem(
      END_TIME,
      JSON.stringify(moment().add(600, 'seconds').unix()),
    );
    setStart(true);
  };
  const getTimeDataFromAsyncStorage = async () => {
    const value = await AsyncStorage.getItem(END_TIME);
    if (value == null) {
      onStartTimer();
    } else {
      if (parseInt(value) - moment().unix() < 0) {
        ResetTimer();
      } else {
        setDuration(parseInt(value) - moment().unix());
        setStart(true);
      }
    }
  };
  const ResetTimer = async (alert = true) => {
    // await AsyncStorage.removeItem(END_TIME)
    await AsyncStorage.multiRemove(['endDuration_Relocation', END_TIME]);
    setStart(false);
    if (alert && makingPayment == false) {
      onTimeOut();
      Alert.alert('Time Out', 'Sorry, your request has timed out', [
        {
          text: 'OK',
        },
      ]);
    }
  };
  const addNewQuote = async (id, newQuote) => {
    if (newQuote?.status === 'pending') {
      const url = BASEURL + ENDPOINTS.GET_USER + newQuote.driverId;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(response => {
          const data = {
            id: id,
            quote: newQuote,
            driver: response.data,
          };
          setQuotes(oldArray => [data, ...oldArray]);
        })
        .catch(error => {});
    }
  };
  const removeQuoteFromList = index => {
    const items = [...quotes];
    items.splice(index, 1);
    setQuotes(items);
  };
  const onRejectQuotePress = async (index, item) => {
    const url = `${BASEURL}${ENDPOINTS.REJECT_BREAKDOWN_QUOTE}/${item.quote._id}/${item.id}`;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(response => {
        removeQuoteFromList(index);
      })
      .catch(error => {});
  };
  const driverQuoteCancelCheck = async (item, index) => {
    return new Promise(async (resolve, reject) => {
      let quotes_update = await database()
        .ref(`${Path_Firebase == '' ? '' : Path_Firebase}/quotes/${item.id}`)
        .once('value');
      if (quotes_update.toJSON().status === 'Cancelled') {
        removeQuoteFromList(index);
        setStart(true);
        setisLoading(false);
        alert('Driver has decided to cancel their quote');
        resolve(false);
      } else {
        resolve(true);
      }
    });
  };
  const onAcceptQuotePress = async (index, item) => {
    setStart(false);
    if (await driverQuoteCancelCheck(item, index)) {
      setisLoading(true);
      const {email} = user;
      const {data} = await fetchPaymentSheetParams(email);
      const {error} = await initPaymentSheet({
        merchantDisplayName: 'Winchit',
        customerId: data.customer,
        customerEphemeralKeySecret: data.ephemeralKey,
        setupIntentClientSecret: data.setupIntent,
        merchantCountryCode: 'GB',
      });
      if (error) {
        setisLoading(false);
        alert('An error occured while making payment\nPlease try again');
      } else {
        if (await driverQuoteCancelCheck(item, index)) {
          const {error} = await presentPaymentSheet();
          if (error) {
            setisLoading(false);
            if (error.code !== 'Canceled') {
              alert('An error occured while making payment\nPlease try again');
            }
          } else {
            if (await driverQuoteCancelCheck(item, index)) {
              setMakingPayment(true);
              const url = `${BASEURL}${ENDPOINTS.ACCEPT_BREAKDOWN_QUOTE}/${item._id}/${item.id}/${myBookingId}`;
              axios
                .post(
                  url,
                  {coupon_code: couponDetails?.code},
                  {headers: {Authorization: `Bearer ${token}`}},
                )
                .then(async response => {
                  setStart(false);
                  // await AsyncStorage.removeItem(END_TIME)
                  await AsyncStorage.multiRemove([
                    'endDuration_Relocation',
                    END_TIME,
                  ]);
                  await AsyncStorage.setItem(
                    screen_routes.relocation_request,
                    '2',
                  );
                  await AsyncStorage.setItem(
                    screen_routes.relocation_request_object,
                    JSON.stringify({quote: response.data, item: item}),
                  );
                  setisLoading(false);
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [
                        {
                          name: RouteNames.breakdownNavigationScreen,
                          params: {
                            quote: response.data,
                            item: item,
                          },
                        },
                      ],
                    }),
                  );
                })
                .catch(error => {
                  alert(
                    'An error occured while accepting quote\nPlease try again',
                  );
                });
            }
          }
        }
      }
    }
  };
  const appStateHandler = async state => {
    if (state == 'active' && makingPayment == false) {
      const value = await AsyncStorage.getItem(END_TIME);
      if (value != null) {
        if (parseInt(value) - moment().unix() < 0) {
          ResetTimer();
        } else {
          setDuration(parseInt(value) - moment().unix());
          setStart(true);
        }
      }
    }
  };
  const listenToQuotes = () => {
    database()
      .ref(`${Path_Firebase == '' ? '' : Path_Firebase}/quotes`)
      .on('child_added', snapshot => {
        if (true) {
          const newQuote = snapshot.toJSON();
          if (newQuote.breakdownRequestId === myBookingId) {
            addNewQuote(snapshot.key, newQuote);
          }
        }
      });
  };
  const getCouponDetails = async () => {
    try {
      setisLoading(true);
      const coupon = await AsyncStorage.getItem('inUseCoupon');
      if (coupon != null && coupon != undefined) {
        const {data} = await axios.post(
          BASEURL + ENDPOINTS.VALIDATE_DISCOUNT_CODE,
          {code: JSON.parse(coupon).code},
          {headers: {Authorization: `Bearer ${token}`}},
        );
        if (data?.status == false) {
          await AsyncStorage.removeItem('inUseCoupon');
          dispatch(setCouponInUse(null));
          alert(
            'The applied coupon code is invalid.\nTry another discount code',
          );
        } else dispatch(setCouponInUse(data.coupon));
      }
      setisLoading(false);
    } catch (error) {
      dispatch(setCouponInUse(null));
      setisLoading(false);
      axiosHandleError(
        error,
        'An error occured while getting coupon details.\nPlease relaunch the app.',
      );
    }
  };
  useEffect(async () => {
    getTimeDataFromAsyncStorage();
    listenToQuotes();
    const listener = AppState.addEventListener('change', appStateHandler);
    getCouponDetails();
    return () => {
      database()
        .ref(`${Path_Firebase == '' ? '' : Path_Firebase}/quotes`)
        .off('child_added');
      listener.remove();
    };
  }, []);
  return (
    <Animatable.View
      duration={250}
      animation={animation}
      style={styles.bottomSheetMainContainer}
      onLayout={onLayout}>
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
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>
          Please wait whilst we get your quotes
        </Text>
        <View style={styles.timerContainer}>
          <Image source={AppImages.timer} style={styles.timerGif} />
          <TimerView
            duration={duration}
            start={start}
            timeout_Function={() => ResetTimer()}
          />
        </View>
      </View>
      <View style={styles.flatList}>
        <FlatList
          data={quotes}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({index, item}) => {
            console.log('item?.quote', item?.quote);
            return (
              <CheckQuotesFlatListItem
                isLoading={isLoading}
                item={item.quote}
                driver={item.driver}
                onAccept={() =>
                  onAcceptQuotePress(index, {id: item.id, ...item.quote})
                }
                onReject={() => onRejectQuotePress(index, item)}
                couponDetails={couponDetails}
              />
            );
          }}
        />
      </View>
      <View style={styles.headerContainer}>
        <Button
          backgroundColor={AppColor.defaultBackground}
          height={responsiveHeight(6)}
          borderRadius={20}
          justifyContent="center"
          marginTop={height * 0.03}
          // marginHorizontal={width * 0.04}
          width={width - width * 0.08}
          onPress={() => {
            // ResetTimer(false)
            onCancel();
          }}
          marginBottom={couponDetails ? 0 : height * 0.02}
          borderColor={AppColor.defaultBackground}
          borderWidth={1}
          text="Cancel"
          textColor="white"
          fontSize={RFValue(14)}
        />
      </View>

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
    </Animatable.View>
  );
};
export default BreakdownGetQuotes;
