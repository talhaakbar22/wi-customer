// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Dimensions,
  StatusBar,
  AppState,
  ImageBackground,
  Keyboard,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import MapView, {PROVIDER_GOOGLE} from 'react-native-maps';
import {RFValue} from 'react-native-responsive-fontsize';
import {connect, useDispatch, useSelector} from 'react-redux';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
// Constants
import {AppColor} from '../../constants/Colors';
import {AppImages} from '../../assets/Images';
const {height, width} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS} from '../../config/Config';
import fonts from '../../constants/fonts';
import mapStyle from '../../constants/mapsstyles';
import styles from './styles';
import {headerBarMarginTop} from '../../constants/Dimens';
// Helpers
import {
  setNotificationStatus,
  setUserData,
} from '../../redux/actions/userActions';
import {GetVechiles, SelectVechiles} from '../../redux/actions/vechileActions';
import {SetLocation} from '../../redux/actions/locationAction';
import {setNowStatus} from '../../redux/actions/set-now-actions';

// Components
import MediumButton from '../../components/button-medium-custom';
import TopBar from '../../components/top-bar-header';
import HomeReminder from '../../components/relocate-schedule/home-reminder';
import RouteNames from '../../constants/route-names';
import AsyncStorage from '@react-native-async-storage/async-storage';
import screen_routes from '../../config/screen_routes';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Modal from 'react-native-modal';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {TextInputNoIcon} from '../../components/inputs-custom';
import Button from '../../components/button-custom';
import Loader from '../../components/loader';
const HomeScreen = ({
  navigation,
  route,
  location,
  userData,
  vehicles,
  SetLocation,
  GetVechiles,
  SelectVechiles,
  setNowStatus,
}) => {
  const dispatch = useDispatch();
  const {notificationStatus} = useSelector(state => state.userReducer);
  const mapViewRef = useRef();
  const [loading, setLoading] = useState(false);
  const [showVModel, setShowVModel] = useState(route?.params?.showVehicleModel);
  const [currentTime] = useState(new Date().getHours());
  const [morning] = useState('Good Morning');
  const [afternoon] = useState('Good Afternoon');
  const [evening] = useState('Good Evening');
  const [isInProgressDriver, setIsInProgressDriver] = useState(false);
  const [inProgressRide, setInProgressRide] = useState(null);
  const [nextRequest, setNextRequest] = useState(null);
  const [showList, setShowList] = useState(false);
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [vehicleMakeModel, setVehicleMakeModel] = useState('');

  const animateToRegion = () => {
    mapViewRef.current.animateToRegion(
      {
        latitude: parseFloat(`${location.location.latitude}`),
        longitude: parseFloat(`${location.location.longitude}`),
        longitudeDelta: 0.01,
        latitudeDelta: 0.01,
      },
      1000,
    );
  };
  const onRelocateVehiclePress = () => {
    dispatch(setNowStatus(false));
    if (vehicles.selected_vechile != null) {
      if (isInProgressDriver == false && inProgressRide == null) {
        navigation.navigate(RouteNames.relocationVehicleSelectorScreen);
      } else
        alert(
          'A scheduled winch is going on, you will be able to create a new winch when it completes.',
        );
    } else
      Alert.alert(
        'Alert',
        'You have not added any vehicle to your profile.\nPlease add a vehicle to continue.',
        [
          {
            text: 'Ok',
            onPress: () => navigation.navigate(RouteNames.manageVehicles),
          },
        ],
      );
  };

  const onBreakdownPress = () => {
    console.log('the break down button has been pressed');
    setLoading(true);
    if (vehicles.selected_vechile != null) {
      if (isInProgressDriver == false && inProgressRide == null) {
        getNearbyDrivers();
      } else
        alert(
          'A scheduled winch is going on, you will be able to create a new winch when it completes.',
        );
    } else
      Alert.alert(
        'Alert',
        'You have not added any vehicle to your profile.\nPlease add a vehicle to continue.',
        [
          {
            text: 'Ok',
            onPress: () => navigation.navigate(RouteNames.manageVehicles),
          },
        ],
      );
    setLoading(false);
  };
  const onMapPress = () => {
    if (showList) setShowList(false);
  };
  const onListPress = show => {
    setShowList(show);
  };
  const onDrawerButtonPress = () => {
    if (notificationStatus) dispatch(setNotificationStatus(false));
    navigation.openDrawer();
  };
  const onUpComingAndGoingOnRidePress = () => {
    if (isInProgressDriver) {
      navigation.navigate(RouteNames.relocateLaterNavigationScreen, {
        item: inProgressRide,
        driver: inProgressRide.driverId,
      });
    } else {
      navigation.navigate(RouteNames.relocateLaterRequestDetailScreen, {
        item: nextRequest,
      });
    }
  };
  const userLocationListener = () => {
    Geolocation.watchPosition(
      data => {
        SetLocation(data.coords);
      },
      error => {},
      {
        accuracy: {
          android: 'high',
          ios: 'best',
        },
        enableHighAccuracy: true,
        timeout: 15000,
        interval: 10000,
        maximumAge: 10000,
        distanceFilter: 10,
        forceRequestLocation: true,
        forceLocationManager: true,
        showLocationDialog: true,
      },
    );
  };
  const getInProgressRide = () => {
    const url = `${BASEURL}${ENDPOINTS.CUSTOMER_GET_INPROGRESS_DRIVER}/${userData?.user?._id}`;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(async response => {
        if (response.data.status) {
          await AsyncStorage.setItem(
            screen_routes.relocateLaterObject,
            JSON.stringify(response.data.requests[0]),
          );
          setIsInProgressDriver(true);
          setInProgressRide(response.data.requests[0]);
        } else {
          await AsyncStorage.removeItem(screen_routes.relocateLaterObject);
          setInProgressRide(null);
          setIsInProgressDriver(false);
        }
      })
      .catch(error => {});
  };
  const getNearbyDrivers = async () => {
    console.log(
      'this is actually working function called on breakdown button press',
    );
    // setLoading(true);
    // const config = {
    //   headers: {
    //     Authorization: `Bearer ${userData.token}`,
    //   },
    // };
    // await axios
    //   .post(
    //     BASEURL + ENDPOINTS.GET_NEARBY_DRIVERS,
    //     {
    //       location: {
    //         coordinates: [
    //           `${location.location.longitude}`,
    //           `${location.location.latitude}`,
    //         ],
    //       },
    //     },
    //     config,
    //   )
    //   .then(async response => {
    //     console.log(
    //       '🚀 ~ file: index.js:155 ~ getNearbyDrivers ~ response.data:',
    //       response.data,
    //     );
    // setLoading(false);
    // // if (response.data && response.data?.length >= 1) {
    // //   dispatch(setNowStatus(false));
    // //   navigation.navigate(RouteNames.breakdownCreateRequestScreen);
    // // } else {
    dispatch(setNowStatus(true));
    Alert.alert(
      'Coming Soon',
      'We don’t cover your area for instant requests at the moment. Please schedule a relocation request.',
      [
        {
          text: 'No',
        },
        ,
        {
          text: 'Yes',
          onPress: () => {
            if (vehicles.selected_vechile != null) {
              if (isInProgressDriver == false && inProgressRide == null) {
                navigation.navigate(RouteNames.relocationVehicleSelectorScreen);
              } else
                alert(
                  'A scheduled winch is going on, you will be able to create a new winch when it completes.',
                );
            } else
              Alert.alert(
                'Alert',
                'You have not added any vehicle to your profile.\nPlease add a vehicle to continue.',
                [
                  {
                    text: 'Ok',
                    onPress: () =>
                      navigation.navigate(RouteNames.manageVehicles),
                  },
                ],
              );
          },
        },
      ],
    );
    // }
    // })
    // .catch(error => {
    //   setLoading(false);
    //   Alert.alert('Error', JSON.stringify(error));
    // });
  };
  const getNextScheduledRide = () => {
    const url = BASEURL + ENDPOINTS.GET_NEXT_SCHEDULED_RIDE;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(response => {
        if (response.status == 200) {
          setNextRequest(response.data);
        }
      })
      .catch(error => {
        setNextRequest(null);
      });
  };
  const getNotificationCount = async () => {
    try {
      const {data} = await axios.get(
        BASEURL + ENDPOINTS.GET_UNREAD_NOTIFICATION_COUNT,
        {headers: {Authorization: `Bearer ${userData.token}`}},
      );
      if (data > 0) dispatch(setNotificationStatus(true));
      else dispatch(setNotificationStatus(false));
    } catch (error) {
      console.log(error, 'error while getting notif count on home');
    }
  };

  const getVehicles = async () => {
    var myHeaders = new Headers();
    myHeaders.append('Authorization', `Bearer ${userData.token}`);
    var requestOptions = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };

    setLoading(true);
    fetch(`${BASEURL}${ENDPOINTS.GET_VEHICLES}`, requestOptions)
      .then(response => response.json())
      .then(result => {
        if (result.vehicle) {
          let temp = [];
          result.vehicle.forEach(element => {
            let item = {};
            item['vehicleId'] = element._id;
            item['make_model'] = element.make;
            item['registration_no'] = element.registration;
            temp.push(item);
          });
          GetVechiles(temp);
          SelectVechiles(temp[0]);
          setLoading(false);
        } else {
          setLoading(false);
          alert(
            'An error occured while getting your vehicles\nPlease try again later',
          );
        }
      })
      .catch(error => {
        axiosHandleError(
          error,
          'An error occured while getting your vehicles\nPlease try again later',
        );
      });
  };

  const addvechiletbDb = () => {
    if (vehicleMakeModel == '') {
      Alert.alert('Error', 'vehicle Make & Model cannot be empty');
    } else if (registrationNumber == '') {
      Alert.alert('Error', 'Registration Number cannot be empty');
    }
    setLoading(true);
    let data = {
      vehicleMake: vehicleMakeModel,
      vehicleRegistration: registrationNumber,
    };
    Keyboard.dismiss();
    fetch(BASEURL + ENDPOINTS.ADD_VECHILE, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${userData.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
      .then(response => response.json())
      .then(data => {
        setShowVModel(false);
        setLoading(false);
        getVehicles();
      })
      .catch(err => {
        setLoading(false);
      });
  };

  const appStateChangeHandler = state => {
    if (state == 'active') {
      getInProgressRide();
      getNextScheduledRide();
    }
  };
  useEffect(() => {
    userLocationListener();
    AsyncStorage.setItem('otp', '1');
    console.log(
      {
        latitude: parseFloat(`${location.location.latitude}`),
        longitude: parseFloat(`${location.location.longitude}`),
        longitudeDelta: 0.1,
        latitudeDelta: 0.1,
      },
      'location',
    );

    navigation.addListener('focus', async () => {
      getInProgressRide();
      getNextScheduledRide();
      getNotificationCount();
    });
    const listener = AppState.addEventListener('change', appStateChangeHandler);
    return () => {
      listener.remove();
      // AppState.removeEventListener('change', appStateChangeHandler)
    };
  }, []);
  return (
    <View style={styles.mainContainer}>
      <StatusBar backgroundColor={AppColor.defaultBackground} />
      <Loader isLoading={loading} top={responsiveHeight(35)} />
      <MapView
        onPress={onMapPress}
        trackViewChanges={false}
        provider={PROVIDER_GOOGLE}
        customMapStyle={mapStyle}
        showsMyLocationButton={false}
        zoomEnabled={true}
        followsUserLocation={true}
        initialRegion={{
          latitude: parseFloat(`${location.location.latitude}`),
          longitude: parseFloat(`${location.location.longitude}`),
          longitudeDelta: 0.1,
          latitudeDelta: 0.1,
        }}
        showsUserLocation={true}
        showLocation={true}
        loadingIndicatorColor={AppColor.defaultBackground}
        loadingEnabled={true}
        style={styles.mainContainer}
        ref={mapViewRef}
      />
      <View style={[styles.mainView, {marginTop: headerBarMarginTop}]}>
        <TopBar
          buttonPress={onDrawerButtonPress}
          listPressed={onListPress}
          showList={showList}
          buttonIcon="menu"
          showVehicles={true}
          nav={navigation}
          vechiles={vehicles}
          userId={userData?.user?._id}
          onMyLocationPress={animateToRegion}
        />
      </View>
      <HomeReminder
        showReminder={isInProgressDriver || nextRequest ? true : false}
        rideDetails={isInProgressDriver ? inProgressRide : nextRequest}
        isRideGoingOn={isInProgressDriver}
        onPress={onUpComingAndGoingOnRidePress}
      />
      <ImageBackground
        source={AppImages.blurBackground}
        style={styles.bottomSheetContainer}
        cornerRadius={15}
        cardElevation={15}>
        <Text style={styles.bottomSheetNameText}>
          {currentTime < 12 && currentTime >= 4
            ? morning
            : currentTime >= 12 && currentTime < 17
            ? afternoon
            : evening}
          , {userData?.user?.firstName}
        </Text>
        <View style={styles.buttonsContainer}>
          <MediumButton
            width={width * 0.42}
            height={responsiveHeight(6)}
            backgroundColor={AppColor.defaultBackground}
            borderRadius={12}
            borderWidth={1}
            loading={loading}
            borderColor={AppColor.defaultBackground}
            justifyContent={'center'}
            text="Relocate Vehicle"
            fontSize={RFValue(14)}
            fontFamily={fonts.bold}
            textColor={'white'}
            textAlign={'center'}
            onPress={onRelocateVehiclePress}
          />
          <MediumButton
            height={responsiveHeight(6)}
            width={width * 0.42}
            backgroundColor={AppColor.defaultBackground}
            borderRadius={12}
            loading={loading}
            borderWidth={1}
            borderColor={AppColor.defaultBackground}
            justifyContent={'center'}
            text="Breakdown"
            fontSize={RFValue(14)}
            fontFamily={fonts.bold}
            textColor={'white'}
            textAlign={'center'}
            onPress={onBreakdownPress}
          />
        </View>
      </ImageBackground>
      <Modal
        testID={'modal'}
        isVisible={showVModel}
        backdropOpacity={0.6}
        useNativeDriver={true}
        hideModalContentWhileAnimating={true}
        backdropTransitionOutTiming={0}
        animationInTiming={500}
        animationOutTiming={500}
        style={{
          justifyContent: 'center',
          position: 'absolute',
          alignSelf: 'center',
          top: 90,
        }}>
        <ScrollView
          bounces={false}
          // refreshControl={
          //   <RefreshControl
          //     refreshing={this.state.refreshing_list}
          //     onRefresh={this.onRefresh}
          //     tintColor="#000"
          //     titleColor="#000"
          //   />
          // }
          style={{
            flex: 1,
            marginHorizontal: 0,
          }}
          showsVerticalScrollIndicator={false}>
          <View
            style={{
              backgroundColor: 'white',
              height: hp(55),
              // borderTopLeftRadius: 20,
              // borderTopRightRadius: 20,
              paddingHorizontal: 2,
              paddingBottom: 1,
              borderWidth: 1,
              borderRadius: 20,
              borderColor: '#DDDDDD',
              // display: 'flex',
              // alignItems: 'center',
              // justifyContent: 'space-between',
              flex: 1,
              paddingVertical: headerBarMarginTop + 4,
            }}>
            {/* <ImageBackground source={AppImages.modelBG} > */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                // marginTop: 10,
                marginHorizontal: 20,
                alignSelf: 'center',
              }}>
              <Text style={styles.information}>
                Welcome to Winchit! Your account is now set up.
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 6,
                marginHorizontal: 23,
                alignSelf: 'center',
              }}>
              <Text style={styles.description}>
                Before you go and book your first Winch, please enter the
                vehicle info you wish to relocate.
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 8,
                marginHorizontal: 23,
                alignSelf: 'center',
              }}>
              <TextInputNoIcon
                value={registrationNumber?.toUpperCase()}
                onChangeText={setRegistrationNumber}
                placeholder="Registration Number"
                style={{
                  width: responsiveWidth(80),
                }}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 6,
                marginHorizontal: 18,
                alignSelf: 'center',
              }}>
              <TextInputNoIcon
                value={vehicleMakeModel}
                onChangeText={setVehicleMakeModel}
                placeholder="Make & Model of vehicle"
                style={{
                  width: responsiveWidth(80),
                }}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 30,
                marginHorizontal: 23,
                alignSelf: 'center',
              }}>
              <Button
                // disabled={!buttonEnabled}
                backgroundColor={AppColor.defaultBackground}
                borderColor={AppColor.defaultBackground}
                height={responsiveHeight(6)}
                borderRadius={5}
                justifyContent="center"
                onPress={addvechiletbDb}
                text="Let's go!"
                textColor={AppColor.white}
                fontSize={RFValue(14)}
                width={responsiveWidth(50)}
              />
            </View>

            {/* </ImageBackground> */}
          </View>
        </ScrollView>
      </Modal>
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
const actions = {
  setUserData,
  GetVechiles,
  SetLocation,
  SelectVechiles,
  setNowStatus,
};
export default connect(mapStateToProps, actions)(HomeScreen);
