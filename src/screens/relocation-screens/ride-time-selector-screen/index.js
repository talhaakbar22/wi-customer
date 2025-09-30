// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {View, Dimensions, Keyboard, Platform} from 'react-native';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {getStatusBarHeight} from 'react-native-status-bar-height';
import {CommonActions} from '@react-navigation/native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import axios from 'axios';
// Constants
const {height, width} = Dimensions.get('window');
import {AppColor} from '../../../constants/Colors';
import {BASEURL, ENDPOINTS, GOOGLE_MAPS_APIKEY} from '../../../config/Config';
import screen_routes from '../../../config/screen_routes';
import mapStyle from '../../../constants/mapsstyles';

import styles from './styles';
import RouteNames from '../../../constants/route-names';
// Helpers
import {
  axiosHandleError,
  getEtaFromLatLongs,
} from '../../../utils/helperFunctions';
// Components
import TopBar from '../../../components/top-bar-header';
import MarkerComponent from '../../../components/map-marker';
import TimePickerRelocateSchedule from '../../../components/relocate-schedule/time-picker';
import Loader from '../../../components/loader';
import TimeSelectorMainModal from '../../../components/relocation/time-selection/main-modal';
import TimeSelectionSummaryModal from '../../../components/relocation/time-selection/summary-modal';
import DiscountCodeModal from '../../../components/discount-code-modal';
import {setCouponInUse} from '../../../redux/actions/userActions';

const RelocateRideTimeSelectorScreen = ({
  navigation,
  route,
  userData,
  location,
}) => {
  const {
    pickuplocation,
    pickuplocationname,
    dropofflocation,
    dropofflocationname,
    keylocation,
    iskeyoncurrentlocation,
    keylocationname,
    vehicleId,
    canCarAccess,
    canVehicleStart,
    canCarRoll,
    canSteeringWheelTurn,
  } = route.params;
  const dispatch = useDispatch();
  const couponDetails = useSelector(state => state.userReducer?.couponInUse);
  const mapViewRef = useRef();
  const [isLoading, setIsLoading] = useState(false);
  const [dateAndTime, setDateAndTime] = useState(
    new Date(moment().clone().add(1, 'day')),
  );

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickNow, setPickNow] = useState(false);
  const [date, setDate] = useState(null);
  const [bottom, setBottom] = useState(0);
  const [time, setTime] = useState(null);
  const [eta, setEta] = useState(null);
  const [showInfoModal, setShowInfoModal] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [showDiscountApplyModal, setShowDiscountApplyModal] = useState(false);
  const [showDiscountError, setShowDiscountError] = useState(false);
  const [discountCode, setDiscountCode] = useState('');

  const onDatePickerNextPress = () => {
    setIsLoading(true);
    const date =
      dateAndTime.getDate() == new Date().getDate()
        ? new Date(moment().clone().add(1, 'day'))
        : dateAndTime;
    setDate(moment(date).format('DD-MMM-YYYY'));
    setTime(moment(date).format('hh:mm a'));
    setShowDatePicker(false);
  };
  const onNextButtonPress = () => {
    setIsLoading(false);
    setShowInfoModal(false);
    setShowConfirmModal(true);
  };
  const animateToRegion = () => {
    mapViewRef.current.animateToRegion(
      {
        latitude: location.location.latitude,
        longitude: location.location.longitude,
        longitudeDelta: 0.01,
        latitudeDelta: 0.01,
      },
      1000,
    );
  };
  const onNowPress = () => {
    setPickNow(true);
    setDateAndTime(new Date());
    setDate(moment().format('DD-MMM-YYYY'));
    setTime(moment().format('hh:mm a'));
  };
  const onLaterPress = () => {
    const tomorrow = new Date(moment().clone().add(1, 'day'));
    setDateAndTime(tomorrow);
    setEta(null);
    setDate(null);
    setTime(null);

    // setDate(moment(tomorrow).format('DD-MMM-YYYY'))
    // setTime(moment(tomorrow).format('hh:mm a'))
    setPickNow(false);
  };
  const focusOnMarkers = () => {
    mapViewRef.current.fitToSuppliedMarkers(['1', '2', '3'], {
      animated: true,
      edgePadding: {
        top: responsiveHeight(10),
        right: responsiveWidth(20),
        bottom: responsiveHeight(10),
        left: responsiveWidth(20),
      },
    });
  };
  const onShowPickerPress = () => {
    setShowDatePicker(!showDatePicker);
  };
  const onGetQuotesPress = code => {
    Keyboard.dismiss();
    setIsLoading(true);
    const data = {
      dropoff_location: {
        lat: dropofflocation.latitude,
        long: dropofflocation.longitude,
        string: dropofflocationname,
      },
      pickupKeys_location: {
        lat: keylocation?.latitude,
        long: keylocation?.longitude,
        string: keylocationname,
      },
      pickup_location: {
        lat: pickuplocation.latitude,
        long: pickuplocation.longitude,
        string: pickuplocationname,
      },
      dropoffDate: pickNow ? null : dateAndTime,
      isKeyAtPickupLocation: iskeyoncurrentlocation ? 'Yes' : 'No',
      notes: additionalNotes == '' ? null : additionalNotes,
      vehicle_id: vehicleId,
      car_access: canCarAccess,
      vehicle_start_status: canVehicleStart,
      roll_status: canCarRoll,
      steering_status: canSteeringWheelTurn,
      user_id: userData?.user?._id,
    };
    console.log('🚀 ~ file: index.js:167 ~ onGetQuotesPress ~ data:', data);
    const url = `${BASEURL}${ENDPOINTS.ADD_NEW_RELOCATION_REQUEST}`;
    axios
      .post(url, data, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(async response => {
        if (code != undefined || code != null) {
          await AsyncStorage.setItem(
            'inUseCoupon',
            JSON.stringify({code: code}),
          );
          dispatch(setCouponInUse(code));
        }
        if (response.data.request?.requestType == 'RelocateNow') {
          await AsyncStorage.setItem(screen_routes.relocation_now_request, '1');
          await AsyncStorage.setItem(
            screen_routes.relocation_now_object,
            JSON.stringify({
              request: response.data.res.fireRequestId,
              mongoDbId: response.data.request._id,
            }),
          );
          // await AsyncStorage.setItem(screen_routes.relocation_now_object, `${response.data.res.fireRequestId}`)
          setIsLoading(false);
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
          setIsLoading(false);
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
        setIsLoading(false);

        axiosHandleError(
          error,
          'An error occured while creating your request\nPlease try again later',
        );
      });
  };
  console.log('token', userData.token);
  const onBackButtonPress = () => {
    if (showConfirmModal) {
      setShowInfoModal(true);
      setShowConfirmModal(false);
    } else if (showInfoModal) {
      navigation.goBack();
    }
  };
  const getMapHeight = () => {
    if (pickNow) {
      if (Platform.OS == 'android') {
        return heightPercentageToDP(75) + getStatusBarHeight();
      } else {
        if (height > 900) {
          return heightPercentageToDP(73) + getStatusBarHeight();
        } else return heightPercentageToDP(75) + getStatusBarHeight();
      }
    } else {
      if (Platform.OS == 'android') {
        return heightPercentageToDP(69) + getStatusBarHeight();
      } else {
        if (height > 900) {
          return heightPercentageToDP(68) + getStatusBarHeight();
        } else return heightPercentageToDP(64) + getStatusBarHeight();
      }
    }
  };
  const getCouponDetails = async () => {
    try {
      setIsLoading(true);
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
      setIsLoading(false);
    } catch (error) {
      dispatch(setCouponInUse(null));
      setIsLoading(false);
      axiosHandleError(
        error,
        'An error occured while getting coupon details.\nPlease relaunch the app.',
      );
    }
  };
  useEffect(() => {
    getCouponDetails();
    Keyboard.addListener('keyboardWillShow', data => {
      setBottom(data.endCoordinates.height);
    });
    Keyboard.addListener('keyboardWillHide', () => {
      setBottom(0);
    });
  }, []);
  useEffect(() => {
    const calculateTotalETA = async () => {
      if (date !== null || time !== null) {
        setIsLoading(true);
        const etaPickupToDropoff = await getEtaFromLatLongs(
          pickuplocation,
          dropofflocation,
        );
        if (keylocation == null) {
          const finalTime = moment(dateAndTime, 'HH:mm:ss').add(
            parseInt(etaPickupToDropoff),
            'seconds',
          );
          setEta(moment(finalTime).format('DD-MMM-YYYY hh:mm a'));
          setIsLoading(false);
        } else {
          const etaKeyToPickup = await getEtaFromLatLongs(
            keylocation,
            pickuplocation,
          );
          const totalTime =
            parseInt(etaPickupToDropoff) + parseInt(etaKeyToPickup);
          const finalTime = moment(dateAndTime, 'HH:mm:ss').add(
            parseInt(totalTime),
            'seconds',
          );
          setEta(moment(finalTime).format('DD-MMM-YYYY hh:mm a'));
          setIsLoading(false);
        }
      }
    };
    calculateTotalETA();
  }, [date, time]);
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TopBar
          buttonPress={onBackButtonPress}
          buttonIcon="back"
          showVehicles={false}
          nav={navigation}
          onMyLocationPress={animateToRegion}
        />
      </View>
      <Loader isLoading={isLoading} top={responsiveHeight(40)} />
      <MapView
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: location.location.latitude,
          longitude: location.location.longitude,
          longitudeDelta: 0.1,
          latitudeDelta: 0.1,
        }}
        showsUserLocation={true}
        showsMyLocationButton={false}
        zoomEnabled={true}
        loadingEnabled={false}
        loadingIndicatorColor={AppColor.defaultBackground}
        style={{
          height: getMapHeight(),
          width: width,
        }}
        ref={mapViewRef}
        customMapStyle={mapStyle}>
        <Marker
          trackViewChanges={false}
          key={'1'}
          zIndex={2}
          identifier={'1'}
          coordinate={{
            latitude: pickuplocation.latitude,
            longitude: pickuplocation.longitude,
          }}
          anchor={{x: 0.11, y: 1.002}}>
          <MarkerComponent
            type="vehicle-pickup"
            location={pickuplocationname}
          />
        </Marker>
        <Marker
          key={'2'}
          zIndex={4}
          trackViewChanges={false}
          identifier={'2'}
          coordinate={{
            latitude: dropofflocation.latitude,
            longitude: dropofflocation.longitude,
          }}
          anchor={{x: 0.11, y: 1.002}}>
          <MarkerComponent
            type="vehicle-dropoff"
            location={dropofflocationname}
          />
        </Marker>
        {!iskeyoncurrentlocation && keylocationname !== pickuplocationname && (
          <Marker
            key={'3'}
            zIndex={6}
            identifier={'3'}
            trackViewChanges={false}
            coordinate={{
              latitude: keylocation.latitude,
              longitude: keylocation.longitude,
            }}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent type="key-pickup" location={keylocationname} />
          </Marker>
        )}
        <MapViewDirections
          origin={{
            latitude: pickuplocation.latitude,
            longitude: pickuplocation.longitude,
          }}
          destination={{
            latitude: dropofflocation.latitude,
            longitude: dropofflocation.longitude,
          }}
          apikey={GOOGLE_MAPS_APIKEY}
          strokeWidth={3}
          strokeColor="green"
          optimizeWaypoints={true}
          onReady={focusOnMarkers}
        />
        {iskeyoncurrentlocation !== true && (
          <MapViewDirections
            origin={{
              latitude: pickuplocation.latitude,
              longitude: pickuplocation.longitude,
            }}
            destination={{
              latitude: keylocation.latitude,
              longitude: keylocation.longitude,
            }}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={3}
            optimizeWaypoints={true}
            onReady={focusOnMarkers}
            strokeColor="red"
          />
        )}
      </MapView>
      {showInfoModal && (
        <TimeSelectorMainModal
          navigation={navigation}
          onNowPress={onNowPress}
          onLaterPress={onLaterPress}
          pickNow={pickNow}
          onShowTimePress={onShowPickerPress}
          selectedDate={date}
          selectedTime={time}
          eta={eta}
          onNextButtonPress={onNextButtonPress}
        />
      )}
      {showConfirmModal && (
        <TimeSelectionSummaryModal
          bottom={bottom}
          eta={eta}
          additionalTextValue={additionalNotes}
          onAdditionalTextChange={setAdditionalNotes}
          onGetQuotesPress={onGetQuotesPress}
          loading={isLoading}
          iskeyoncurrentlocation={iskeyoncurrentlocation}
          pickupLocationName={pickuplocationname}
          dropoffLocationName={dropofflocationname}
          keyLocationName={keylocationname}
          onHaveDiscountCodePress={() => setShowDiscountApplyModal(true)}
          couponDetails={couponDetails}
          car_access={canCarAccess}
          canVehicleStart={canVehicleStart}
          roll_status={canCarRoll}
          steering_status={canSteeringWheelTurn}
        />
      )}
      {showDiscountApplyModal && (
        <DiscountCodeModal
          discountCode={discountCode}
          setDiscountCode={setDiscountCode}
          onClosePress={() => setShowDiscountApplyModal(false)}
          showError={showDiscountError}
          setShowDiscountError={setShowDiscountError}
          onDiscountCodeApplied={discount => {
            onGetQuotesPress(discount);
          }}
        />
      )}
      {showDatePicker && (
        <TimePickerRelocateSchedule
          pickerDate={dateAndTime}
          minimumDate={new Date(moment().clone().add(1, 'day'))}
          onCancelPress={() => setShowDatePicker(false)}
          onNextPress={onDatePickerNextPress}
          onDateChange={setDateAndTime}
        />
      )}
    </View>
  );
};
const mapStateToProps = state => {
  return {
    userData: state.userReducer,
    vehicles: state.vechileReducer,
    location: state.locationReducer,
  };
};
const actions = {};
export default connect(
  mapStateToProps,
  actions,
)(RelocateRideTimeSelectorScreen);
