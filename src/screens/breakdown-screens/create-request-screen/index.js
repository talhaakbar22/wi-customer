// Libraries
import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Image,
  Dimensions,
  ActivityIndicator,
  Platform,
  Alert,
  BackHandler,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import {connect, useDispatch, useSelector} from 'react-redux';
import KeepAwake from '@sayem314/react-native-keep-awake';
import axios from 'axios';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {CommonActions} from '@react-navigation/native';
import {getStatusBarHeight} from 'react-native-status-bar-height';
// Constants
import {AppColor} from '../../../constants/Colors';
import {AppImages} from '../../../assets/Images';
const {height, width} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS} from '../../../config/Config';
import screen_routes from '../../../config/screen_routes';
import {GOOGLE_MAPS_APIKEY} from '../../../config/Config';
import mapStyle from '../../../constants/mapsstyles';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
const END_TIME = 'endDuration';
// Helpers
import {
  searchPlacesApi,
  getLatLongFromPlaceName,
  getPlaceNameFromLatLong,
  axiosHandleError,
  getEtaFromLatLongs,
} from '../../../utils/helperFunctions';
import {setCouponInUse} from '../../../redux/actions/userActions';
// Components
import BreakdownIssueSelector from '../../../components/breakdown/issue-selector';
import BreakDownQuestionaireSelector from '../../../components/breakdown/questionaire-selector';
import BreakdownLocationSelector from '../../../components/breakdown/location-selector';
import BreakDownRequestSummary from '../../../components/breakdown/request-summary';
import BreakdownGetQuotes from '../../../components/breakdown/get-quotes';
import TopBar from '../../../components/top-bar-header';
import MarkerComponent from '../../../components/map-marker';
import moment from 'moment';
import DiscountCodeModal from '../../../components/discount-code-modal';

const CreateRequestScreen = ({navigation, route}) => {
  const dispatch = useDispatch();
  const mapViewRef = useRef();
  const userData = useSelector(state => state.userReducer);
  const vehicles = useSelector(state => state.vechileReducer);
  const location = useSelector(state => state.locationReducer);
  const [isBreakDownRequest, setIsBreakDownRequest] = useState(true);
  const [isBreakDownRequestTwo, setIsBreakDownRequestTwo] = useState(false);
  const [breakDownIssueSelectLocation, setBreakDownIssueSelectLocation] =
    useState(false);
  const [breakDownIssueCompleted, setBreakDownIssueCompleted] = useState(false);
  const [showDiscountApplyModal, setShowDiscountApplyModal] = useState(false);
  const [showDiscountError, setShowDiscountError] = useState(false);
  const [breakDownGetQoutes, setBreakDownGetQoutes] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [selectedCause, setSelectedCause] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [canSteeringWheelTurn, setCanSteeringWheelTurn] = useState('');
  const [canVehicleStart, setCananVehicleStart] = useState('');
  const [canCarRoll, setCanCarRoll] = useState('');
  const [canCarAccess, setCanCarAccess] = useState('');
  const [submitBooking, setSubmitBooking] = useState(false);
  const [cancelBooking, setCancelBooking] = useState(false);
  const [eta, setEta] = useState(null);
  const [passangersList] = useState([
    {no: '1', checked: false},
    {no: '2', checked: false},
    {no: '3', checked: false},
    {no: '4', checked: false},
    {no: '5+', checked: false},
  ]);
  const [bookingId, setBookingId] = useState(null);
  const [bookingIdMongo, setBookingIdMongo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pickupAddress, setPickupAddress] = useState('');
  const [pickupCoordinates, setPickupCoordinates] = useState(null);
  const [dropoffCoordinates, setDropoffCoordinates] = useState(null);
  const [dropoffAddress, setDropoffAddress] = useState('');
  const [numOfPassangers, setNumOfPassangers] = useState('');
  const [breakdownIssueButton, setBreakdownIssueButton] = useState(false);
  const [breakdownIssueSelectTwoButton, setBreakdownIssueSelectTwoButton] =
    useState(false);
  const [autoFillLoading, setAutoFillLoading] = useState(false);
  const [autoFillListShow, setAutoFillListShow] = useState(false);
  const [placesList, setPlacesList] = useState([]);
  const [focusedInput, setFocusedInput] = useState('');
  const [currentTime] = useState(new Date().getHours());
  const [morning] = useState('Good Morning');
  const [afterNoon] = useState('Good Afternoon');
  const [evening] = useState('Good Evening');
  const [showList, setShowList] = useState(false);
  const [bottomSheetHeight, setBottomSheetHeight] = useState(
    responsiveHeight(20),
  );
  const [animation, setAnimation] = useState('slideInRight');
  const onSelectNumOfPassangers = item => {
    passangersList.forEach((element, index) => {
      if (item.no == element.no) {
        if (element.checked) {
          setNumOfPassangers('');
        } else {
          setNumOfPassangers(item.no == '5+' ? '5' : item.no);
        }
        element.checked = !element.checked;
      } else {
        element.checked = false;
      }
    });
  };
  const onGetQuotesPress = async code => {
    setAnimation('slideInRight');
    setSubmitBooking(true);
    const customerPin = (Math.floor(Math.random() * 10000) + 10000)
      .toString()
      .substring(1);
    const data = {
      issue_type: selectedCause,
      passengers_no: numOfPassangers,
      pin: customerPin,
      roll_status: canCarRoll,
      car_access: canCarAccess,
      status: 'active',
      steering_status: canSteeringWheelTurn,
      vehicle_start_status: canVehicleStart,
      type: 'break_down',
      user_id: userData?.user?._id,
      vehicle_id: vehicles.selected_vechile.vehicleId,
      pickup_location: {
        lat: pickupCoordinates.latitude,
        long: pickupCoordinates.longitude,
        string: pickupAddress,
      },
      dropoff_location: {
        lat: dropoffCoordinates.latitude,
        long: dropoffCoordinates.longitude,
        string: dropoffAddress,
      },
    };
    console.log('🚀 ~ file: index.js:128 ~ onGetQuotesPress ~ data:', data);

    const url = `${BASEURL}${ENDPOINTS.ADD_NEW_BREAKDOWN_REQUEST}`;
    axios
      .post(url, data, {headers: {Authorization: `Bearer ${userData.token}`}})
      .then(async response => {
        setBookingId(response.data.res.fireRequestId);
        setBookingIdMongo(response.data.request._id);
        if (code != undefined || code != null) {
          await AsyncStorage.setItem(
            'inUseCoupon',
            JSON.stringify({code: code}),
          );
          dispatch(setCouponInUse(code));
        }

        await AsyncStorage.setItem(screen_routes.relocation_request, '1');
        await AsyncStorage.setItem(
          screen_routes.relocation_request_object,
          JSON.stringify(response.data.request),
        );
        await AsyncStorage.setItem(
          screen_routes.relocation_request_object_id,
          `${response.data.res.fireRequestId}`,
        );
        await AsyncStorage.setItem(
          screen_routes.relocation_request_time,
          `${+new Date()}`,
        );
        await AsyncStorage.multiRemove([
          screen_routes.relocation_request_time,
          END_TIME,
        ]);
        // await AsyncStorage.removeItem(screen_routes.relocation_request_time)
        // await AsyncStorage.removeItem(END_TIME)
        setSubmitBooking(false);
        setBreakDownIssueCompleted(false);
        setBreakDownGetQoutes(true);
      })
      .catch(error => {
        setSubmitBooking(false);
        axiosHandleError(
          error,
          'Some error occured while creating breakdown request\nPlease try again later',
        );
      });
  };
  const onHaveDiscountCodePress = () => {
    setShowDiscountApplyModal(true);
  };
  console.log('coupenInUse', setCouponInUse);
  useEffect(() => {}, []);
  const getPersonsIcon = no => {
    let list = parseInt(no);
    let array = [];
    let view;
    for (let i = 0; i < list; i++) {
      array.push({
        id: i,
      });
    }
    view = array.map((item, index) => (
      <Image
        key={String(index)}
        source={AppImages.person}
        style={{
          height: 20,
          width: 20,
          margin: 5,
        }}
        resizeMode={'contain'}
      />
    ));
    return view;
  };
  const onSubmitPress = from => {
    setAnimation('slideInRight');
    if (from === 'first') {
      setIsBreakDownRequest(false);
      setIsBreakDownRequestTwo(true);
    } else if (from == 'second') {
      setIsBreakDownRequestTwo(false);
      setBreakDownIssueSelectLocation(true);
    } else if (from == 'complete') {
      setBreakDownIssueCompleted(false);
      setBreakDownGetQoutes(true);
    }
  };
  const onBreakdownIssueSelect = selected => {
    if (selected === '') {
      setSelectedCause(selected);
      setSelectedImage(selected);
      setBreakdownIssueButton(false);
    } else {
      setSelectedCause(selected);
      setBreakdownIssueButton(true);
      switch (selected) {
        case 'Accident':
          setSelectedImage(AppImages.carCrashIcon);
          break;
        case 'Overheating':
          setSelectedImage(AppImages.OverheatingIcon);
          break;
        case 'Wrong fuel':
          setSelectedImage(AppImages.WrongfuelIcon);
          break;
        case 'Battery died':
          setSelectedImage(AppImages.batteryIcon);
          break;
        case 'Puncture':
          setSelectedImage(AppImages.punctureIcon);
          break;
        case 'Other':
          setSelectedImage(AppImages.otherHazardIcon);
          break;
        default:
          setSelectedImage(AppImages.otherHazardIcon);
      }
    }
  };
  const onNextButtonPress = () => {
    setAnimation('slideInRight');
    if (pickupAddress.length > 0 && dropoffAddress.length > 0) {
      setBreakDownIssueSelectLocation(false);
      setBreakDownIssueCompleted(true);
    }
  };
  const animationToRegion = () => {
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
  const onLocationTextChange = async text => {
    setPlacesList([]);
    setAutoFillLoading(true);
    setAutoFillListShow(true);
    const list = await searchPlacesApi(text, location.location);
    setPlacesList(list);
    setAutoFillListShow(true);
    setAutoFillLoading(false);
  };
  const onLocationPress = async text => {
    setAutoFillListShow(false);
    setAutoFillLoading(false);
    setPlacesList([]);
    const address = await getLatLongFromPlaceName(text);
    if (focusedInput == '1') {
      setPickupAddress(text);
      setPickupCoordinates({
        latitude: address.geometry.location.lat,
        longitude: address.geometry.location.lng,
      });
    } else {
      setDropoffAddress(text);
      setDropoffCoordinates({
        latitude: address.geometry.location.lat,
        longitude: address.geometry.location.lng,
      });
    }
  };
  const focusOnMarkers = () => {
    if (
      pickupAddress !== '' &&
      pickupCoordinates !== null &&
      dropoffAddress !== '' &&
      dropoffCoordinates !== null
    ) {
      mapViewRef.current.fitToSuppliedMarkers(['2', '3']);
    }
  };
  const getCorrectMapHeight = () => {
    if (breakDownIssueSelectLocation) {
      let height = responsiveHeight(100);
      if (isBreakDownRequest || isBreakDownRequestTwo) {
        height = height - responsiveHeight(40);
      } else if (breakDownIssueCompleted) {
        if (Platform.OS == 'android') {
          height = height - responsiveHeight(45);
        } else {
          height = height - responsiveHeight(49);
        }
      } else if (breakDownIssueSelectLocation) {
        height = height - responsiveHeight(32);
      }
      return height;
    } else {
      if (Platform.OS == 'android') return height - bottomSheetHeight;
      else return height - bottomSheetHeight - getStatusBarHeight();
    }
  };
  const goingBackHandler = () => {
    Alert.alert(
      'Go Back?',
      'Are you sure you want to go back? Going back will cancel the Winch.',
      [
        {
          text: 'Yes',
          onPress: () => onGetQuotesTimeOut(),
        },
        {
          text: 'No',
        },
      ],
    );
  };
  const onBackButtonPress = () => {
    setAnimation('slideInLeft');
    if (isBreakDownRequest) {
      navigation.goBack();
    } else if (isBreakDownRequestTwo) {
      setIsBreakDownRequest(true);
      setIsBreakDownRequestTwo(false);
    } else if (breakDownIssueSelectLocation) {
      setBreakDownIssueSelectLocation(false);
      setIsBreakDownRequestTwo(true);
    } else if (breakDownIssueCompleted) {
      setBreakDownIssueCompleted(false);
      setBreakDownIssueSelectLocation(true);
    } else if (breakDownGetQoutes) {
      goingBackHandler();
    }
    return true;
  };
  const headerVehicleListPress = show => {
    setShowList(show);
  };
  const onSteeringWheelStatusPress = text => {
    setCanSteeringWheelTurn(text);
  };

  const onVehicleStartUpdatePress = text => {
    setCananVehicleStart(text);
  };

  const onCarRollStatusPress = text => {
    setCanCarRoll(text);
  };
  const onCarAccessStatusPress = text => {
    setCanCarAccess(text);
  };
  const onClearInputPress = inputToClear => {
    Keyboard.dismiss();
    setAutoFillListShow(false);
    if (inputToClear == '1') {
      setPickupCoordinates(null);
      setPickupAddress('');
    } else {
      setDropoffAddress('');
      setDropoffCoordinates(null);
    }
  };
  const onAddressCurrentLocationPress = async () => {
    setLoading(true);
    const address = await getPlaceNameFromLatLong(
      location.location.latitude,
      location.location.longitude,
    );
    setPickupAddress(address.formatted_address);
    setPickupCoordinates({
      latitude: location.location.latitude,
      longitude: location.location.longitude,
    });
    setLoading(false);
    mapViewRef.current.animateCamera({
      center: {
        latitude: location.location.latitude,
        longitude: location.location.longitude,
      },
      heading: 0,
      zoom: 15,
    });
  };
  const onPickupAddressTextChange = text => {
    setPickupAddress(text);
    if (text.length > 2) {
      onLocationTextChange(text);
    } else {
      setAutoFillListShow(false);
    }
  };
  const onDropoffAddressTextChange = text => {
    setDropoffAddress(text);
    if (text.length > 2) {
      onLocationTextChange(text);
    } else {
      setAutoFillListShow(false);
    }
  };
  const onAddressInputFocus = focused => {
    setFocusedInput(focused);
    if (focused == '' && pickupCoordinates == null) {
      setPickupAddress('');
    }
  };
  const onGetQuotesTimeOut = async () => {
    setCancelBooking(true);
    const url = `${BASEURL}${ENDPOINTS.EXPIRE_BREAKDOWN_REQUEST}/${bookingIdMongo}/${bookingId}`;
    axios
      .get(url, {headers: {Authorization: `Bearer: ${userData.token}`}})
      .then(async response => {
        await AsyncStorage.multiRemove([
          screen_routes.relocation_request,
          screen_routes.relocation_request_object,
          screen_routes.relocation_request_object_id,
          screen_routes.relocation_request_time,
          END_TIME,
        ]);
        setCancelBooking(false);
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
        // alert('An error occured while cancelling the request.\nPlease try again')
        setCancelBooking(false);
      });
  };
  const cancelRequest = async () => {
    setCancelBooking(true);
    const url = `${BASEURL}${ENDPOINTS.CANCEL_BREAKDOWN_REQUEST}/${bookingIdMongo}/${bookingId}`;
    console.log(url);
    axios
      .get(url, {headers: {Authorization: `Bearer: ${userData.token}`}})
      .then(async response => {
        await AsyncStorage.multiRemove([
          screen_routes.relocation_request,
          screen_routes.relocation_request_object,
          screen_routes.relocation_request_object_id,
          screen_routes.relocation_request_time,
          END_TIME,
        ]);
        // await AsyncStorage.removeItem(screen_routes.relocation_request)
        // await AsyncStorage.removeItem(screen_routes.relocation_request_object)
        // await AsyncStorage.removeItem(screen_routes.relocation_request_object_id)
        // await AsyncStorage.removeItem(screen_routes.relocation_request_time)
        // await AsyncStorage.removeItem(END_TIME)
        setCancelBooking(false);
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
          'An error occured while cancelling the request.\nPlease try again',
        );
        setCancelBooking(false);
      });
  };
  const onCancelRequestPress = () => {
    Alert.alert('Cancel Winch', 'Are you sure you want to cancel the winch? ', [
      {
        text: 'Yes',
        onPress: () => cancelRequest(),
      },
      {
        text: 'No',
      },
    ]);
  };
  const checkPreviousData = () => {
    if (route.params) {
      const {obj, id} = route.params;
      setBookingId(id);
      setBookingIdMongo(obj._id);
      setBreakDownGetQoutes(true);
      setBreakDownIssueCompleted(false);
      setIsBreakDownRequest(false);
      setIsBreakDownRequestTwo(false);
      setPickupCoordinates({
        latitude: obj.pickup.location.coordinates[1],
        longitude: obj.pickup.location.coordinates[0],
      });
      setPickupAddress(obj.pickup.address);
      setDropoffCoordinates({
        latitude: obj.dropoff.location.coordinates[1],
        longitude: obj.dropoff.location.coordinates[0],
      });
      setDropoffAddress(obj.dropoff.address);
      setNumOfPassangers(obj.passengers_no);
      setCanCarRoll(obj.roll_status);
      setCanCarAccess(obj?.can_access);
      setCanSteeringWheelTurn(obj.steering_status);
      setCananVehicleStart(obj?.vehicle_start_status);
      setSelectedCause(obj.issue_type);
      animationToRegion();
    }
  };
  const onViewLayout = event => {
    const {x, y, width, height} = event.nativeEvent.layout;
    setBottomSheetHeight(height);
  };
  useEffect(checkPreviousData, []);
  useEffect(() => {
    if (
      canCarRoll != '' &&
      canSteeringWheelTurn != '' &&
      numOfPassangers != '' &&
      canCarAccess != '' &&
      canVehicleStart != ''
    ) {
      setBreakdownIssueSelectTwoButton(true);
    } else {
      setBreakdownIssueSelectTwoButton(false);
    }
  }, [
    canCarRoll,
    canCarAccess,
    canSteeringWheelTurn,
    canVehicleStart,
    numOfPassangers,
  ]);
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', onBackButtonPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', onBackButtonPress);
    };
  }, []);
  useEffect(() => {
    const calculateTotalETA = async () => {
      if (pickupCoordinates != null && dropoffCoordinates != null) {
        setLoading(true);
        const etaPickupToDropoff = await getEtaFromLatLongs(
          pickupCoordinates,
          dropoffCoordinates,
        );
        const finalTime = moment(new Date(), 'HH:mm:ss').add(
          parseInt(etaPickupToDropoff),
          'seconds',
        );
        setEta(moment(finalTime).format('DD-MMM-YYYY hh:mm a'));
        setLoading(false);
      }
    };
    calculateTotalETA();
  }, [pickupCoordinates, dropoffCoordinates]);
  return (
    <View style={styles.mainContainer}>
      {/* {renderMapView()} */}
      <MapView
        provider={PROVIDER_GOOGLE}
        customMapStyle={mapStyle}
        onPress={() => {
          if (showList) setShowList(false);
        }}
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
          height: breakDownIssueSelectLocation
            ? getCorrectMapHeight()
            : height - bottomSheetHeight,
          width: width,
        }}
        ref={mapViewRef}
        onLayout={() => focusOnMarkers()}>
        {pickupAddress !== '' && pickupCoordinates !== null && (
          <Marker
            coordinate={pickupCoordinates}
            key={'2'}
            zIndex={4}
            identifier={'2'}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent type="vehicle-pickup" location={pickupAddress} />
          </Marker>
        )}
        {dropoffAddress !== '' && dropoffCoordinates != null && (
          <Marker
            coordinate={dropoffCoordinates}
            key={'3'}
            zIndex={6}
            identifier={'3'}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent type="vehicle-dropoff" location={dropoffAddress} />
          </Marker>
        )}
        {pickupCoordinates != null && dropoffCoordinates != null && (
          <MapViewDirections
            origin={pickupCoordinates}
            destination={dropoffCoordinates}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={3}
            strokeColor={'#00903D'}
            optimizeWaypoints={true}
            onReady={() => focusOnMarkers()}
          />
        )}
      </MapView>
      <KeepAwake />
      <View style={styles.mainView}>
        <TopBar
          buttonPress={onBackButtonPress}
          nav={navigation}
          listPressed={headerVehicleListPress}
          showList={showList}
          buttonIcon={AppImages.backCircle}
          showVehicles={BreakdownGetQuotes ? false : true}
          onMyLocationPress={animationToRegion}
        />
      </View>
      {(loading || submitBooking || cancelBooking) && (
        <View style={styles.loader}>
          <ActivityIndicator
            size={'large'}
            color={AppColor.defaultBackground}
          />
        </View>
      )}
      {isBreakDownRequest && (
        <BreakdownIssueSelector
          name={userData.user.firstName}
          currTime={currentTime}
          morning={morning}
          afternoon={afterNoon}
          evening={evening}
          selectedVehicle={vehicles.selected_vechile}
          next={onSubmitPress}
          update={onBreakdownIssueSelect}
          breakDownIssueButton={breakdownIssueButton}
          selectedCause={selectedCause}
          selectedImage={selectedImage}
          onLayout={onViewLayout}
        />
      )}
      {isBreakDownRequestTwo && (
        <BreakDownQuestionaireSelector
          canSterringwillTurn={canSteeringWheelTurn}
          BreakDownIssueSelectTwoButton={breakdownIssueSelectTwoButton}
          onSteeringUpdate={onSteeringWheelStatusPress}
          carRoll={canCarRoll}
          canVehicleStart={canVehicleStart}
          onVehicleStartUpdate={onVehicleStartUpdatePress}
          carRollUpdate={onCarRollStatusPress}
          carAccess={canCarAccess}
          carAccessUpdate={onCarAccessStatusPress}
          pessangersList={passangersList}
          selectPessngers={onSelectNumOfPassangers}
          next={onSubmitPress}
          onLayout={onViewLayout}
          animation={animation}
        />
      )}

      {breakDownIssueSelectLocation && (
        <BreakdownLocationSelector
          autoFillLoading={autoFillLoading}
          autoFillListShow={autoFillListShow}
          PlacesList={placesList}
          clearinput1={() => onClearInputPress('1')}
          clearinput2={() => onClearInputPress('2')}
          moveToCurrentLocation={onAddressCurrentLocationPress}
          showDoneText={true}
          setLocationText={onLocationPress}
          pickupCoordinates={pickupCoordinates}
          dropOffCoordinates={dropoffCoordinates}
          currentLocation={pickupAddress}
          currentLocationUpdate={onPickupAddressTextChange}
          focusedInput={focusedInput}
          focused={onAddressInputFocus}
          takeToLocation={dropoffAddress}
          takeToLocationUpdate={onDropoffAddressTextChange}
          onNext={onNextButtonPress}
          onLayout={onViewLayout}
          animation={animation}
        />
      )}
      {breakDownIssueCompleted && (
        <BreakDownRequestSummary
          pickupAddress={pickupAddress}
          dropOffAddress={dropoffAddress}
          eta={eta}
          selectedImage={selectedImage}
          selectedCause={selectedCause}
          pessengers={getPersonsIcon(numOfPassangers)}
          canSterringwillTurn={canSteeringWheelTurn}
          canVehicleStart={canVehicleStart}
          carRoll={canCarRoll}
          canCarAccess={canCarAccess}
          submit_booking={submitBooking}
          noOfPessengers={numOfPassangers}
          next={onGetQuotesPress}
          onLayout={onViewLayout}
          onHaveDiscountCodePress={onHaveDiscountCodePress}
          animation={animation}
        />
      )}
      {breakDownGetQoutes && (
        <BreakdownGetQuotes
          myBookingId={bookingId}
          bookingIdMongo={bookingIdMongo}
          onCancel={onCancelRequestPress}
          navigation={navigation}
          onTimeOut={onGetQuotesTimeOut}
          token={userData.token}
          user={userData?.user}
          onLayout={onViewLayout}
          animation={animation}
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
export default connect(mapStateToProps)(CreateRequestScreen);
