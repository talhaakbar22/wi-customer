// Libraries
import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  Alert,
  TouchableOpacity,
  FlatList,
  Platform,
  Linking,
  Pressable,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import moment from 'moment';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {
  initPaymentSheet,
  presentPaymentSheet,
} from '@stripe/stripe-react-native';
import database from '@react-native-firebase/database';
import axios from 'axios';
import {Icon} from 'react-native-elements';
import {connect, useDispatch, useSelector} from 'react-redux';
import {ActivityIndicator, Divider} from 'react-native-paper';
import getSymbolFromCurrency from 'currency-symbol-map';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {getStatusBarHeight} from 'react-native-status-bar-height';
// Constants
import {AppColor} from './../../../constants/Colors';
const {height} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS, Path_Firebase} from '../../../config/Config';
import fonts from '../../../constants/fonts';
import mapStyle from '../../../constants/mapsstyles';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
// Helpers
import {fetchPaymentSheetParams} from '../../../utils/payments';
import {
  axiosHandleError,
  calculateDiscount,
} from '../../../utils/helperFunctions';
// Components
import RelocateScheduleQuoteItem from '../../../components/relocate-schedule/quote-item';
import ActionButtons from '../../../components/relocate-schedule/action-buttons';
import CustomerMapDirectoinView from '../../../components/map-view-directions';
import MarkerComponent from '../../../components/map-marker';
import AllLocationsComponent from '../../../components/all-locations-component';
import Loader from '../../../components/loader';
import {setCouponInUse} from '../../../redux/actions/userActions';
import {AppImages} from '../../../assets/Images';
import NotesTextCustom from '../../../components/notes-text';
import screen_routes from '../../../config/screen_routes';
import {CommonActions} from '@react-navigation/native';
import TimePickerRelocateSchedule from '../../../components/relocate-schedule/time-picker';
const MyBookingRequestDetailScreen = ({route, navigation}) => {
  const dispatch = useDispatch();
  const couponDetails = useSelector(state => state.userReducer?.couponInUse);

  const userData = useSelector(state => state.userReducer);
  // console.log(
  //   'userData.tokenuserData.tokenuserData.tokenuserData.tokenuserData.token',
  //   userData.token,
  // );
  const location = useSelector(state => state.locationReducer);
  const {item} = route.params;
  console.log(
    'item?.customer?.ratingitem?.customer?.ratingitem?.customer?.ratingitem?.customer?.rating',
    item?.driverId?.rating?.currentRating,
  );
  console.log('itemitemitemitemitemitemitemitemitemit', item?.status);
  const mapView = useRef();
  const [quote_accpet_loading, setquote_accpet_loading] = useState(false);
  const [status, setstatus] = useState(null);
  const [quotes, setquotes] = useState([]);
  const [accepted_quotes, setaccepted_quotes] = useState(null);
  const [is_quotes_accepted, setis_quotes_accepted] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [unreadMessages, setunreadMessages] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [bottomSheetHeight, setBottomSheetHeight] = useState(0);
  const [discountedPrice, setDiscountedPrice] = useState('');
  const [discountedPriceOne, setDiscountedPriceOne] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [renewalDate, setRenewalDate] = useState(false);
  const [dateAndTime, setDateAndTime] = useState(
    new Date(moment().clone().add(1, 'day')),
  );
  console.log('discountedPriceOne', discountedPriceOne);
  console.log('accepted_quotes', accepted_quotes?.price);
  const [isPickupAndDropOffShow, setIsPickupAndDropOffShow] = useState(false);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const onDatePickerNextPress = () => {
    const date =
      dateAndTime.getDate() == new Date().getDate()
        ? new Date(moment().clone().add(1, 'day'))
        : dateAndTime;
    setDate(moment(date).format('DD-MMM-YYYY'));

    setTime(moment(date).format('hh:mm a'));
    setShowDatePicker(false);
  };
  const onShowPickerPress = () => {
    console.log('show picker pressed');
    setShowDatePicker(!showDatePicker);
  };
  const onShowDatePickerPress = () => {
    console.log('show picker pressed');
    setRenewalDate(true);
    setShowDatePicker(!showDatePicker);
  };
  const getdate = () => {
    if (item?.dropoffDate == undefined || item?.dropoffDate == null)
      return new Date(item?.createdAt);
    else return new Date(item?.dropoffDate);
  };
  const checkForMessages = () => {
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` +
          item?.firebase_id,
      )
      ?.orderByChild('user/_id')
      ?.equalTo(item?.driverId?._id)
      ?.on('value', async snapshot => {
        if (snapshot.hasChildren()) {
          let count = 0;
          const promises = [];
          snapshot.forEach(child => {
            if (child.val().isRead == false) {
              promises.push(
                new Promise(resolve => {
                  count += 1;
                  resolve();
                }),
              );
            }
          });
          Promise.all(promises).then(() => {
            setunreadMessages(count);
          });
        }
      });
  };

  const cancelRequest = async () => {
    setisLoading(true);
    const token = await AsyncStorage.getItem('token');
    if (item?.firebase_id) {
      let url = `${BASEURL}${ENDPOINTS.CANCEL_RELOCATE_REQUEST}/${item?._id}/${item?.firebase_id}`;
      await axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(async response => {
          await AsyncStorage.removeItem(screen_routes.relocateLaterObject);
          setstatus('Customer_Cancelled');
          setisLoading(false);
          Alert.alert(
            'Winch Cancelled',
            'Winch has been cancelled successfully',
            [
              {
                text: 'OK',
                onPress: () => {
                  navigation.navigate(RouteNames.dashboard);
                },
              },
            ],
          );
        })
        .catch(error => {
          setisLoading(false);
          Alert.alert('Error', 'Request cancellation has error', [
            {
              text: 'OK',
            },
          ]);
        });
    }
  };
  const onCancelPress = () => {
    setShowMenu(false);
    console.log('cancel quote has been pressed');
    Alert.alert(
      'Alert',
      item?.status === 'active'
        ? 'Are you sure you want to cancel your Winch?'
        : 'Are you sure you want to cancel your Winch? \n10% of the total amount will be charged',
      [
        {
          text: 'Yes',
          onPress: () => {
            cancelRequest();
          },
          style: 'default',
        },
        {
          text: 'No',
          style: 'cancel',
        },
      ],
    );
  };
  const onEditPress = () => {
    setShowMenu(false);
    navigation.navigate(RouteNames.relocateLaterEditScreen, {item});
  };
  const getQuotes = async () => {
    setisLoading(true);
    const url = `${BASEURL}${ENDPOINTS.CUSTOMET_GET_QUOTES_AGAINST_RELOCATE_SCHEDULE}/${item?._id}`;
    await axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(response => {
        response.data.quotes.forEach(element => {
          console.log(
            'each element response of customer get quotes against reslocate schedule: ' +
              JSON.stringify(element),
          );
          console.log(
            'dropoff time only for each element is ' +
              JSON.stringify(element?.proposed_drop_off_time?.time),
          );
          if (element.status == 'accept') {
            setis_quotes_accepted(true);
            setaccepted_quotes(element);
          }
        });
        setquotes(
          response.data.quotes.filter(item => item?.status === 'pending'),
        );
        console.log('response.data.quotes.', response.data.quotes);
        console.log(
          'discountedPriceOne is here now',
          response?.data?.quotes[0].price_after_discount,
        );
        console.log(
          'response?.data?.quotes?.price',
          response?.data?.quotes[0]?.price,
        );
        setDiscountedPriceOne(response?.data?.quotes[0].price_after_discount);
        setOriginalPrice(response?.data?.quotes[0]?.price);
        setisLoading(false);
      })
      .catch(error => {
        setis_quotes_accepted(false);
        setisLoading(false);
      });
  };

  const checkQuoteStatus = quoteId => {
    return new Promise(resolve => {
      axios
        .get(BASEURL + ENDPOINTS.GET_QUOTE_DETAILS + quoteId)
        .then(response => {
          if (response.data.quote.status == 'pending') resolve(true);
          else {
            setquote_accpet_loading(false);
            alert('Driver has decided to cancel their quote');
            getQuotes();
            resolve(false);
          }
        })
        .catch(error => {
          setquote_accpet_loading(false);
          axiosHandleError(
            error,
            'An error occured while accepting the quote\nPlease try again later',
          );
          getQuotes();
          resolve(false);
        });
    });
  };
  const rejectQuote = async (index, item) => {
    setquote_accpet_loading(true);
    const token = await AsyncStorage.getItem('token');
    const url = `${BASEURL}${ENDPOINTS.REJECT_RELOCATION_QUOTE}/${item?._id}/${item?.firebase_id}`;
    await axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(response => {
        const newQuotesList = quotes;
        newQuotesList.splice(index, 1);
        setquotes(newQuotesList);
        setquote_accpet_loading(false);
      })
      .catch(error => {
        Alert.alert(
          'Error',
          'An error occured while cancelling the quote\nTry again later',
          [
            {
              text: 'OK',
            },
          ],
        );
        setquote_accpet_loading(false);
      });
  };
  const expiredQuote = async (index, item) => {
    setquote_accpet_loading(true);
    const newQuotesList = quotes;
    newQuotesList.splice(index, 1);
    setquotes(newQuotesList);
    setquote_accpet_loading(false);
  };
  const onAcceptQuotePress = async quote => {
    console.log('quote on press of accept quote', quote);
    setquote_accpet_loading(true);
    if (await checkQuoteStatus(quote._id)) {
      const {email} = userData.user;
      const {data} = await fetchPaymentSheetParams(email);
      console.log('data we are getting from fetchPaymentSheetPar api', data);
      if (await checkQuoteStatus(quote._id)) {
        const {error} = await initPaymentSheet({
          merchantDisplayName: 'Winchit',
          customerId: data.customer,
          customerEphemeralKeySecret: data.ephemeralKey,
          setupIntentClientSecret: data.setupIntent,
          merchantCountryCode: 'GB',
        });
        if (error) {
          setquote_accpet_loading(false);
          alert('An error occured while making payment\nPlease try again');
        } else {
          const {error} = await presentPaymentSheet();
          if (await checkQuoteStatus(quote._id)) {
            if (error) {
              setquote_accpet_loading(false);
              if (error.code !== 'Canceled') {
                // alert(error.message)
                alert(
                  'An error occured while making payment\nPlease try again',
                );
              }
            } else {
              const url = `${BASEURL}${ENDPOINTS.ACCEPT_RELOCATION_QUOTE}/${quote?._id}/${quote?.firebase_id}/${item?.firebase_id}`;
              axios
                .post(
                  url,
                  {coupon_code: couponDetails?.code},
                  {headers: {Authorization: `Bearer ${userData.token}`}},
                )
                .then(async response => {
                  console.log(
                    'response>>>>>>>>>> after accepting',
                    JSON.stringify(response?.data),
                  );
                  console.log(response?.data?.price_after_discount);
                  setDiscountedPrice(response?.data?.price_after_discount);
                  setis_quotes_accepted(true);
                  setaccepted_quotes(quote);
                  setquote_accpet_loading(false);
                  console.log('coupenDetails', couponDetails?.code);
                  console.log('Accepted_quote', accepted_quotes);
                  Alert.alert(
                    'Quote Accepted',
                    'Your driver has been notified',
                    [{text: 'OK'}],
                  );
                })
                .catch(error => {
                  axiosHandleError(
                    error,
                    'An error occured while accepting the request\nPlease try again',
                  );
                  setquote_accpet_loading(false);
                });
            }
          }
        }
      }
    }
  };

  const renderItem = ({item, index}) => {
    return (
      <RelocateScheduleQuoteItem
        item={item}
        driver={item?.driverId}
        index={index}
        isLoading={quote_accpet_loading}
        onAccept={() => onAcceptQuotePress(item)}
        onExpired={() => {
          expiredQuote(index, item);
        }}
        onReject={() => {
          rejectQuote(index, item);
        }}
        couponDetails={couponDetails}
      />
    );
  };
  console.log('qupotes?.length=%d', quotes?.length);
  const onGetQuotesPress = code => {
    // Keyboard.dismiss();
    // setIsLoading(true);
    console.log('get quotes pressed');
    const data = {
      dropoff_location: {
        lat: item?.dropoff?.location?.coordinates[0],
        long: item?.dropoff?.location?.coordinates[1],
        string: item?.dropoff?.address,
      },
      pickupKeys_location: {
        lat: item?.pickup?.location?.coordinates[0],
        long: item?.pickup?.location?.coordinates[1],
        string: item?.pickup?.address,
      },
      pickup_location: {
        lat: item?.pickupKeys?.location?.coordinates[0],
        long: item?.pickupKeys?.location?.coordinates[1],
        string: item?.pickupKeys?.address,
      },
      dropoffDate: dateAndTime,
      isKeyAtPickupLocation: item?.isKeyAtPickupLocation ? 'Yes' : 'No',
      notes: item?.notes == '' ? null : item?.notes,
      vehicle_id: item?.vehicleId,
      car_access: item?.car_access,
      vehicle_start_status: item?.vehicle_start_status,
      roll_status: item?.roll_status,
      steering_status: item?.steering_status,
      user_id: item?._id,
    };
    // const data = {
    //   dropoff_location: {
    //     lat: dropofflocation.latitude,
    //     long: dropofflocation.longitude,
    //     string: dropofflocationname,
    //   },
    //   pickupKeys_location: {
    //     lat: keylocation?.latitude,
    //     long: keylocation?.longitude,
    //     string: keylocationname,
    //   },
    //   pickup_location: {
    //     lat: pickuplocation.latitude,
    //     long: pickuplocation.longitude,
    //     string: pickuplocationname,
    //   },
    //   dropoffDate: pickNow ? null : dateAndTime,
    //   isKeyAtPickupLocation: iskeyoncurrentlocation ? 'Yes' : 'No',
    //   notes: additionalNotes == '' ? null : additionalNotes,
    //   vehicle_id: vehicleId,
    //   car_access: canCarAccess,
    //   vehicle_start_status: canVehicleStart,
    //   roll_status: canCarRoll,
    //   steering_status: canSteeringWheelTurn,
    //   user_id: userData?.user?._id,
    // };
    console.log(
      '🚀 ~ file: index.js:419 ~ onGetQuotesPress ~ data:',
      data,
      userData.token,
    );
    const url = `${BASEURL}${ENDPOINTS.ADD_NEW_RELOCATION_REQUEST}`;
    axios
      .post(url, data, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(async response => {
        console.log(
          'response of on get quote press',
          JSON.stringify(response?.data?.res),
        );
        getQuotes();
        if (code != undefined || code != null) {
          console.log('response of get quotes api', response);

          await AsyncStorage.setItem(
            'inUseCoupon',
            JSON.stringify({code: code}),
          );
          dispatch(setCouponInUse(code));
        }
        if (response.data.request?.requestType == 'RelocateNow') {
          // console.log('response of get quotes api', response);

          await AsyncStorage.setItem(screen_routes.relocation_now_request, '1');
          await AsyncStorage.setItem(
            screen_routes.relocation_now_object,
            JSON.stringify({
              request: response.data.res.fireRequestId,
              mongoDbId: response.data.request._id,
            }),
          );
          // await AsyncStorage.setItem(screen_routes.relocation_now_object, `${response.data.res.fireRequestId}`)
          // setIsLoading(false);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: RouteNames.relocationGetQuotesScreen,
                  params: {
                    request: response.data.res.fireRequestId,
                    mongoDbId: response.data.request._id,
                  },
                },
              ],
            }),
          );
        } else {
          // setIsLoading(false);
          navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [
                {
                  name: RouteNames.dashboard,
                },
                {
                  name: RouteNames.relocateJobPostedScreen,
                  params: {
                    request: response.data.request,
                  },
                },
              ],
            }),
          );
        }
      })
      .catch(error => {
        console.log('errer of get quotes api', error);
        // setIsLoading(false);
        axiosHandleError(
          error,
          'An error occured while creating your request\nPlease try again later',
        );
      });
  };

  const focusOnMarkers = () => {
    if (item?.isKeyAtPickupLocation === 'No')
      mapView.current.fitToSuppliedMarkers(['1', '2', '3'], {
        edgePadding: {
          top: height * 0.01,
          bottom: height * 0.01,
          right: height * 0.01,
          left: height * 0.01,
        },
      });
    else
      mapView.current.fitToSuppliedMarkers(['2', '3'], {
        edgePadding: {
          top: height * 0.01,
          bottom: height * 0.01,
          right: height * 0.01,
          left: height * 0.01,
        },
      });
  };
  const getCorrectStatusText = status => {
    if (status == 'Cancelled') {
      return 'Winch Cancelled';
    } else if (status == 'Completed') {
      return 'Completed';
    } else if (status == 'active') {
      return 'New';
    } else {
      return 'Quote Accepted';
    }
  };
  const onBackButtonPress = () => {
    navigation.goBack();
  };
  const onHelpPress = () => {
    setShowMenu(false);
    navigation.navigate(RouteNames.helpScreen, {rideDetails: item});
  };
  const onMessageButtonPress = () => {
    navigation.navigate(RouteNames.chatScreen, {
      refCollection: '/relocation_requests/',
      breakdownRequestId: item.firebase_id,
      relocateRequestId: item.firebase_id,
    });
  };
  const getHeightBottomSheet = () => {
    if (Platform.OS == 'ios') return height - bottomSheetHeight;
    else height - bottomSheetHeight - getStatusBarHeight();
  };
  const getCouponDetails = async () => {
    try {
      setisLoading(true);
      const coupon = await AsyncStorage.getItem('inUseCoupon');
      if (coupon != null && coupon != undefined) {
        const {data} = await axios.post(
          BASEURL + ENDPOINTS.VALIDATE_DISCOUNT_CODE,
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
  useEffect(() => {
    console.log(
      'item status here ',
      JSON.stringify(item?.selectedQuoteId?.price_after_discount),
    );

    getCouponDetails();
    navigation.addListener('focus', () => {
      console.log('request detail screen is focused');
      if (item?.status == 'Assigned' && item?.driverId !== null)
        checkForMessages();
    });
    navigation.addListener('blur', () => {
      console.log('request detail screen is unfocused');
      if (item?.status == 'Assigned' && item?.driverId !== null)
        database()
          .ref(
            `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` +
              item?.firebase_id,
          )
          .off('value');
    });
    if (
      item.status !== 'Customer_Cancelled' ||
      item.status !== 'Driver_Cancelled' ||
      item.status !== 'Cancelled' ||
      item.status == 'Expired'
    ) {
      getQuotes();
    }
  }, [discountedPriceOne, discountedPrice]);

  return (
    <View style={styles.container}>
      <View style={styles.mainHeaderContainer}>
        <TouchableOpacity
          style={styles.backIconContainer}
          onPress={onBackButtonPress}>
          <Icon type="entypo" size={20} color="#000" name="chevron-thin-left" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.menuIconContainer}
          onPress={() => setShowMenu(!showMenu)}>
          <Icon
            type="entypo"
            size={20}
            color="#000"
            name="dots-three-vertical"
          />
        </TouchableOpacity>
      </View>
      <Loader isLoading={isLoading} top={responsiveHeight(40)} />
      {showMenu && (
        <View style={styles.menuContainer}>
          {item?.status == 'active' && (
            <TouchableOpacity
              style={styles.menuItemContainer}
              onPress={onEditPress}>
              <Icon
                type="ant-design"
                size={20}
                color={AppColor.defaultBackground}
                name="edit"
                style={{width: 20, alignSelf: 'flex-start'}}
              />
              <Text style={[styles.menuText, {marginLeft: 2}]}>Edit</Text>
            </TouchableOpacity>
          )}
          {item?.status != 'Completed' &&
            item?.status != 'Cancelled' &&
            item?.status != 'Expired' && (
              <TouchableOpacity
                style={styles.menuItemContainer}
                onPress={onCancelPress}>
                <Icon
                  type="entypo"
                  size={20}
                  color={AppColor.defaultBackground}
                  name="cross"
                  style={{width: 20, alignSelf: 'flex-start'}}
                />
                <Text style={styles.menuText}>Cancel</Text>
              </TouchableOpacity>
            )}
          <TouchableOpacity
            style={styles.menuItemContainer}
            onPress={onHelpPress}>
            <Icon
              type="entypo"
              size={15}
              color={AppColor.defaultBackground}
              name="help"
              style={{width: 20, alignSelf: 'flex-start'}}
            />
            <Text style={styles.menuText}>Help</Text>
          </TouchableOpacity>
        </View>
      )}
      <MapView
        onPress={() => {
          setShowMenu(false);
        }}
        initialRegion={{
          latitude: location.location.latitude,
          longitude: location.location.longitude,
          longitudeDelta: 0.6,
          latitudeDelta: 0.6,
        }}
        provider={PROVIDER_GOOGLE}
        ref={mapView}
        style={{
          zIndex: 1,
          height:
            Platform.OS == 'ios'
              ? height - bottomSheetHeight
              : height - bottomSheetHeight - getStatusBarHeight(),
          minHeight:
            Platform.OS == 'ios'
              ? height - bottomSheetHeight
              : height - bottomSheetHeight - getStatusBarHeight(),
        }}
        customMapStyle={mapStyle}
        followsUserLocation={false}
        showsUserLocation={true}
        showsMyLocationButton={false}
        loadingEnabled={true}
        loadingIndicatorColor={AppColor.defaultBackground}
        onLayout={focusOnMarkers}>
        {item?.isKeyAtPickupLocation === 'No' &&
          item?.status !== 'InProgress' && (
            <Marker
              key={'1'}
              zIndex={2}
              identifier={'1'}
              coordinate={{
                latitude: item?.pickupKeys?.location?.coordinates[1],
                longitude: item?.pickupKeys?.location?.coordinates[0],
              }}
              anchor={{x: 0.11, y: 1.002}}>
              <MarkerComponent
                type="key-pickup"
                location={item?.pickupKeys?.address}
              />
            </Marker>
          )}
        <Marker
          key={'2'}
          zIndex={4}
          identifier={'2'}
          coordinate={{
            latitude: item?.pickup?.location?.coordinates[1],
            longitude: item?.pickup?.location?.coordinates[0],
          }}
          anchor={{x: 0.11, y: 1.002}}>
          <MarkerComponent
            type="vehicle-pickup"
            location={item?.pickup?.address}
          />
        </Marker>
        <Marker
          key={'3'}
          zIndex={6}
          identifier={'3'}
          coordinate={{
            latitude: item?.dropoff?.location.coordinates[1],
            longitude: item?.dropoff?.location.coordinates[0],
          }}
          anchor={{x: 0.11, y: 1.002}}>
          {/* <CustomerMarkderView
                            source={AppImages.greenMarker}
                            title={"Vehicle drop off"}
                            address={item?.dropoff?.address}
                        /> */}
          <MarkerComponent
            type="vehicle-dropoff"
            location={item?.dropoff?.address}
          />
        </Marker>
        {item?.isKeyAtPickupLocation !== 'Yes' && (
          <CustomerMapDirectoinView
            origin={{
              latitude: item?.pickupKeys?.location?.coordinates[1],
              longitude: item?.pickupKeys?.location?.coordinates[0],
            }}
            strokeColor={'red'}
            destination={{
              latitude: item?.pickup?.location?.coordinates[1],
              longitude: item?.pickup?.location?.coordinates[0],
            }}
            // mapView={mapView}
            onReady={result => {}}
          />
        )}
        <CustomerMapDirectoinView
          origin={{
            latitude: item?.pickup?.location?.coordinates[1],
            longitude: item?.pickup?.location?.coordinates[0],
          }}
          strokeColor={'green'}
          destination={{
            latitude: item?.dropoff?.location?.coordinates[1],
            longitude: item?.dropoff?.location?.coordinates[0],
          }}
          // mapView={mapView}
          onReady={result => {}}
        />
      </MapView>
      <View
        style={styles.bottomSheetMainContainer}
        onLayout={event => {
          const {x, y, width, height} = event.nativeEvent.layout;
          setBottomSheetHeight(
            height - getStatusBarHeight(true) - Platform.OS == 'ios' ? 10 : 0,
          );
        }}>
        {item?.status != 'Cancelled' &&
          item?.status != 'Expired' &&
          item?.status != 'Completed' &&
          item?.status != 'Assigned' && (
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
                    fontFamily: fonts.regular,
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
          )}
        {item?.rescheduleRequestStatus == 'RESCHEDULE_REQUEST_PENDING' && (
          <TouchableOpacity
            style={styles.rescheduleRequestContainer}
            onPress={onMessageButtonPress}>
            <Icon type="foundation" name="alert" color={AppColor.white} />
            <Text style={styles.rescheduleRequestText}>
              {item?.driverId?.firstName} requested a reschedule
            </Text>
            <Icon type="entypo" name="chevron-right" color={AppColor.white} />
          </TouchableOpacity>
        )}

        <View style={styles.rideDetailsContainer}>
          <View
            style={[
              styles.headerStatusContainer,
              (accepted_quotes == null ||
                accepted_quotes?.status == 'Cancelled' ||
                accepted_quotes?.status == 'Rejected') &&
                item?.status != 'Completed' &&
                item?.status != 'Cancelled' &&
                item?.status != 'Assigned' && {justifyContent: 'space-between'},
            ]}>
            {(accepted_quotes == null ||
              accepted_quotes?.status == 'Cancelled' ||
              accepted_quotes?.status == 'Rejected') &&
              item?.status != 'Completed' &&
              item?.status != 'Cancelled' &&
              item?.status != 'Assigned' &&
              item?.status != 'Expired' && (
                <View
                  style={[
                    styles.quoteStatusContainer,
                    {
                      borderColor: '#4990E2',
                      backgroundColor: '#EDEBFF',
                      justifyContent: 'center',
                    },
                  ]}>
                  <Text style={[styles.quoteStatusText, {color: '#4990E2'}]}>
                    New
                  </Text>
                </View>
              )}
            {item?.status == 'Expired' && (
              <View style={[styles.quoteStatusContainerCancelled]}>
                <Text
                  style={[
                    styles.quoteStatusTextCancelled,
                    {fontSize: responsiveFontSize(1.4)},
                  ]}>
                  Winch Expired
                </Text>
              </View>
            )}

            <View style={styles.vehicleDetailContainer}>
              <Text style={styles.vehicleDetailText}>
                {item?.vehicleMake?.substring(0, 16)}
                {item?.vehicleMake?.length > 16 ? '...' : ''}
              </Text>
              <View style={styles.registrationDetailText}>
                <Text
                  style={{
                    color: AppColor.white,
                    fontSize: RFValue(12),
                    fontFamily: fonts.medium,
                    fontWeight: 'bold',
                  }}>
                  {item?.vehicleRegistration?.substring(0, 9).toUpperCase()}
                </Text>
              </View>
              {/* <Text style={styles.registrationDetailText}>
                               
                            </Text> */}
              <Icon
                type="material-community"
                name="car-side"
                size={20}
                color={AppColor.defaultBackground}
              />
            </View>
          </View>
          <AllLocationsComponent
            vehiclePickup={item?.pickup?.address}
            vehicleDropoff={item?.dropoff?.address}
            keyPickup={item?.pickupKeys?.address}
            isKeyAtPickupLocation={item?.isKeyAtPickupLocation}
            allHighlighted={true}
            showDistance={true}
            item={item}
          />
          <Pressable
            onPress={onShowPickerPress}
            style={[styles.quoteStatusAndVehicleContainer, {marginBottom: 10}]}>
            <View style={styles.vehicleDetailContainer}>
              <Icon
                type="material-community"
                name="calendar"
                size={20}
                color={AppColor.defaultBackground}
              />
              <Text style={[styles.additionalText, {marginLeft: 8}]}>
                {date
                  ? date
                  : moment(getdate(item?.dropoffDate)).format('Do MMM YYYY')}
              </Text>
            </View>
            <View style={[styles.vehicleDetailContainer]}>
              <Icon
                type="material-community"
                name="clock-time-four-outline"
                size={20}
                color={AppColor.defaultBackground}
              />
              <Text style={[styles.additionalText, {marginLeft: 8}]}>
                {time
                  ? time
                  : moment(getdate(item?.dropoffDate)).format('hh:mm a')}
              </Text>
            </View>
          </Pressable>
          {showDatePicker && (
            <TimePickerRelocateSchedule
              pickerDate={dateAndTime}
              minimumDate={new Date(moment().clone().add(1, 'day'))}
              onCancelPress={() => setShowDatePicker(false)}
              onNextPress={onDatePickerNextPress}
              onDateChange={setDateAndTime}
            />
          )}

          {item?.status == 'Expired' && renewalDate === false && (
            <TouchableOpacity
              disabled={isLoading}
              style={[
                styles.nextButton,
                {
                  backgroundColor: isLoading
                    ? AppColor.buttonDisableColor
                    : AppColor.defaultBackground,
                  borderRadius: 20,
                  paddingVertical: 10,
                },
              ]}
              onPress={() => onShowDatePickerPress()}>
              <Text style={[styles.blackHeaderText, {color: AppColor.white}]}>
                Pick Date and Time
              </Text>
            </TouchableOpacity>
          )}
          {item?.status == 'Expired' && renewalDate === true && (
            <TouchableOpacity
              disabled={isLoading}
              style={[
                styles.nextButton,
                {
                  backgroundColor: isLoading
                    ? AppColor.buttonDisableColor
                    : AppColor.defaultBackground,
                  borderRadius: 20,
                  paddingVertical: 10,
                },
              ]}
              onPress={() => onGetQuotesPress(null)}>
              <Text style={[styles.blackHeaderText, {color: AppColor.white}]}>
                Repost
              </Text>
            </TouchableOpacity>
          )}
          <NotesTextCustom notes={item?.notes} />
        </View>
        {accepted_quotes?.status == 'pending' && !is_quotes_accepted && (
          <View
            style={[
              styles.rideDetailsContainer,
              styles.customerDetailsContainer,
              {marginTop: 10, paddingVertical: 15, borderRadius: 15},
            ]}>
            {item?.status == 'Cancelled' ? (
              <View style={styles.quoteStatusContainerCancelled}>
                <Text style={styles.quoteStatusTextCancelled}>
                  {getCorrectStatusText(item?.status)}
                </Text>
              </View>
            ) : (
              <View style={styles.quoteStatusContainer}>
                <Text style={styles.quoteStatusText}>
                  {getCorrectStatusText(item?.status)}
                </Text>
              </View>
            )}
            <Text
              style={[
                styles.additionalText,
                {color: 'black', fontWeight: '700', fontSize: RFValue(14)},
              ]}>
              {getSymbolFromCurrency('GBP')}
              <Text
                style={[
                  styles.additionalText,
                  {fontWeight: '700', fontSize: RFValue(14)},
                ]}>
                {/* {calculateDiscount(
                  accepted_quotes?.price,
                  couponDetails?.discount_type,
                  couponDetails?.discount_amount,
                )} */}
                {discountedPriceOne
                  ? discountedPriceOne
                  : accepted_quotes?.price}

                {/* {accepted_quotes?.price} */}
              </Text>
            </Text>
            <View>
              <View style={styles.customerImageAndNameContainer}>
                <Icon
                  type="material-community"
                  size={15}
                  color={AppColor.defaultBackground}
                  name="calendar-month-outline"
                />
                <Text style={styles.timeText}>
                  {moment(accepted_quotes?.proposed_new_time).format(
                    'ddd DD MMM',
                  )}
                </Text>
              </View>
              <View style={styles.customerImageAndNameContainer}>
                <Icon
                  type="material-community"
                  size={15}
                  color={AppColor.defaultBackground}
                  name="clock-time-four-outline"
                />
                <Text style={styles.timeText}>
                  {moment(accepted_quotes?.proposed_new_time).format('hh:mm a')}
                </Text>
              </View>
            </View>
          </View>
        )}

        {is_quotes_accepted && item?.status != 'Expired' ? (
          <>
            <View
              style={[
                styles.rideDetailsContainer,
                styles.customerDetailsContainer,
                {marginTop: 10, paddingVertical: 12, borderRadius: 15},
              ]}>
              {item?.status == 'Cancelled' ? (
                <View style={styles.quoteStatusContainerCancelled}>
                  <Text style={styles.quoteStatusTextCancelled}>
                    {getCorrectStatusText(item?.status)}
                  </Text>
                </View>
              ) : (
                <View style={styles.quoteStatusContainer}>
                  <Text style={styles.quoteStatusText}>
                    {getCorrectStatusText(item?.status)}
                  </Text>
                </View>
              )}
              <Text
                style={[
                  styles.additionalText,
                  {
                    color: 'black',
                    fontWeight: '700',
                    fontSize: RFValue(14),
                  },
                ]}>
                {getSymbolFromCurrency('GBP')}
                <Text
                  style={[
                    styles.additionalText,
                    {fontWeight: '700', fontSize: RFValue(14)},
                  ]}>
                  {item?.selectedQuoteId?.price_after_discount !== undefined
                    ? `${item?.selectedQuoteId?.price_after_discount}`
                    : discountedPriceOne !== undefined
                    ? discountedPriceOne
                    : `${accepted_quotes?.price}`}
                </Text>
              </Text>
              {item?.selectedQuoteId?.price_after_discount ||
              discountedPriceOne ? (
                <Text
                  style={[
                    styles.gretTextLineCut,
                    {fontSize: RFValue(14), marginRight: RFValue(18)},
                  ]}>
                  {getSymbolFromCurrency('GBP')}
                  {accepted_quotes?.price !== undefined
                    ? accepted_quotes?.price
                    : parseFloat(item?.selectedQuoteId?.price).toFixed(2) ||
                      `${originalPrice}`}
                </Text>
              ) : null}
              <View>
                <View style={styles.customerImageAndNameContainer}>
                  <Icon
                    type="material-community"
                    size={15}
                    color={AppColor.defaultBackground}
                    name="calendar-month-outline"
                  />
                  <Text style={styles.timeText}>
                    {moment(accepted_quotes?.proposed_new_time).format(
                      'ddd DD MMM',
                    )}
                  </Text>
                </View>
                <View style={styles.customerImageAndNameContainer}>
                  <Icon
                    type="material-community"
                    size={15}
                    color={AppColor.defaultBackground}
                    name="clock-time-four-outline"
                  />
                  <Text style={styles.timeText}>
                    {moment(accepted_quotes?.proposed_new_time).format(
                      'hh:mm a',
                    )}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={[
                styles.rideDetailsContainer,
                styles.customerDetailsContainer,
                {marginTop: 10},
              ]}>
              <View style={styles.customerImageAndNameContainer}>
                <Image
                  source={{uri: accepted_quotes?.driverId?.avatar}}
                  style={styles.customerImage}
                />
                <View>
                  <Text
                    style={[
                      styles.additionalText,
                      {
                        color: 'black',
                        fontSize: RFValue(14),
                        fontFamily: fonts.medium,
                      },
                    ]}>
                    {accepted_quotes?.driverId?.firstName +
                      ' ' +
                      accepted_quotes?.driverId?.surName}
                  </Text>
                  <View
                    style={[
                      styles.customerDetailsContainer,
                      {justifyContent: 'flex-start'},
                    ]}>
                    <Icon
                      type="entypo"
                      name="star"
                      size={responsiveFontSize(1.75)}
                      color={AppColor.starSelectedColor}
                    />
                    {item?.driverId?.rating?.currentRating != null ? (
                      <Text style={styles.additionalText}>
                        {parseFloat(
                          item?.driverId?.rating?.currentRating,
                        ).toFixed(1) + ' '}
                      </Text>
                    ) : (
                      <Text style={styles.additionalText}>n/a</Text>
                    )}
                  </View>
                </View>
              </View>
              {item?.status != 'Cancelled' &&
                item?.status != 'Completed' &&
                accepted_quotes?.status != 'pending' &&
                accepted_quotes != null &&
                accepted_quotes?.status != 'Cancelled' &&
                accepted_quotes?.status != 'Rejected' && (
                  <ActionButtons
                    onCallButtonPress={() =>
                      Linking.openURL(`tel:${accepted_quotes?.driverId?.phone}`)
                    }
                    unreadMessages={unreadMessages}
                    onMessagePress={() => {
                      onMessageButtonPress();
                    }}
                  />
                )}
            </View>
            {/* <Button
                                    shadowOpacity={0.4}
                                    backgroundColor={AppColor.defaultBackground}
                                    height={40}
                                    borderRadius={20}
                                    justifyContent="center"
                                    width={'100%'}
                                    marginTop={10}
                                    marginBottom={15}
                                    onPress={onTrackDriverPress}
                                    alignSelf="center"
                                    borderColor={AppColor.defaultBackground}
                                    borderWidth={0}
                                    text="Track Driver"
                                    textColor={'white'}
                                    fontSize={RFValue(14)}
                                /> */}
          </>
        ) : (
          item?.status != 'Cancelled' &&
          item?.status != 'Expired' && (
            <View style={styles.flatlistContainer}>
              <View style={styles.quotesHeaderContainer}>
                <Text
                  style={[
                    styles.headerText,
                    {paddingHorizontal: 10, paddingVertical: 5},
                  ]}>
                  Quotes
                </Text>
                <Divider bold={true} />
              </View>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={quotes}
                renderItem={renderItem}
                style={[
                  styles.flatlist,
                  {
                    maxHeight:
                      quotes?.length > 1
                        ? responsiveHeight(20)
                        : responsiveHeight(16),
                  },
                ]}
                keyboardShouldPersistTaps={'always'}
                ItemSeparatorComponent={() => {
                  return (
                    <Divider style={{marginHorizontal: responsiveWidth(2.5)}} />
                  );
                }}
                ListEmptyComponent={() => {
                  return (
                    <View
                      style={{
                        alignSelf: 'center',
                        marginVertical: 25,
                        marginTop: 10,
                      }}>
                      <ActivityIndicator
                        size={'small'}
                        color={AppColor.defaultBackground}
                      />
                      <Text style={styles.waitText}>
                        Your request is currently under review by our drivers,
                        you will receive quotes shortly
                      </Text>
                    </View>
                  );
                }}
                keyExtractor={(item, index) => index.toString()}
              />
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
          )
        )}
      </View>
    </View>
  );
};
export default MyBookingRequestDetailScreen;
