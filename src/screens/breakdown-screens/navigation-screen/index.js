// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Alert,
  Dimensions,
  Image,
  Linking,
  AppState,
  Platform,
  Text,
} from 'react-native';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import database from '@react-native-firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useDispatch, useSelector} from 'react-redux';
import {heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CommonActions, DrawerActions} from '@react-navigation/native';
// Constants
import {AppColor} from '../../../constants/Colors';
import {AppImages} from '../../../assets/Images';
const {width} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS, Path_Firebase} from '../../../config/Config';
import screen_routes from '../../../config/screen_routes';
import mapStyle from '../../../constants/mapsstyles';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
import axios from 'axios';
// Helpers
import {axiosHandleError} from '../../../utils/helperFunctions';
// Components
import TopBar from '../../../components/top-bar-header';
import BreakdownBottomSheet from '../../../components/breakdown/bottom-sheet';
import MarkerComponent from '../../../components/map-marker';
import Loader from '../../../components/loader';
import CustomMapViewDirections from '../../../components/map-view-directions';
import {setAlertStatus} from '../../../redux/actions/alert-check-actions';

const BreakdownNavigationScreen = ({navigation, route, location}) => {
  const dispatch = useDispatch();
  const {item, quote} = route.params;
  console.log('item inside breakdown navigation screen', item);
  const mapViewRef = useRef();
  const userData = useSelector(state => state?.userReducer);
  const {alertStatus} = useSelector(state => state?.alertStatusReducer);
  const [breakdownRequest] = useState(quote?.request);
  const [vehicle] = useState(quote?.vehicle);
  const [driver] = useState(quote?.driver);
  const [loading, setLoading] = useState(true);
  const [assigned, setAssigned] = useState(false);
  const [customerPicked, setCustomerPicked] = useState(false);
  const [inProgress, setInProgress] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [eta, setEta] = useState('');
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [driverLocation, setDriverLocation] = useState(null);
  const [status, setStatus] = useState('');
  const checkForMessages = () => {
    const promise = new Promise((resolve, reject) => {
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/bookings/${
            item.breakdownRequestId
          }`,
        )
        .once('value', snapshot => {
          resolve(snapshot.val().driverId);
        });
    });
    promise.then(driverId => {
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` +
            item.breakdownRequestId,
        )
        .orderByChild('user/_id')
        .equalTo(driverId)
        .on('value', async snapshot => {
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
              setUnreadMessages(count);
            });
          }
        });
    });
  };
  const onRideCancelledByDriver = () => {
    dispatch(setAlertStatus(true));
    if (!alertStatus) {
      Alert.alert(
        'Winch Cancelled',
        'Driver has decided to cancel the winch.',
        [
          {
            text: 'OK',
            onPress: async () => {
              dispatch(setAlertStatus(false));
              await AsyncStorage.multiRemove([
                screen_routes.relocation_request,
                screen_routes.relocation_request_object,
                screen_routes.relocation_request_object_id,
                screen_routes.relocation_request_time,
              ]);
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
            },
          },
        ],
      );
    }
  };
  const rideStatusListener = () => {
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/bookings/${
          item.breakdownRequestId
        }/status`,
      )
      .on('value', async snapshot => {
        const status = snapshot.toJSON();
        setStatus(status);
        if (status == 'Driver_Cancelled') {
          onRideCancelledByDriver();
        } else if (status == 'driver_started') {
          setAssigned(true);
        } else if (status == 'Assigned') {
          setAssigned(true);
        } else if (status == 'Arrived') {
          setAssigned(false);
          setCustomerPicked(true);
        } else if (status == 'InProgress') {
          setAssigned(false);
          setCustomerPicked(false);
          setInProgress(true);
        } else if (status == 'Completed') {
          await AsyncStorage.setItem(screen_routes.relocation_request, '3');
          await AsyncStorage.setItem(
            screen_routes.relocation_request_object,
            JSON.stringify({
              quote: quote,
              driver: driver,
              requestId: item.breakdownRequestId,
              customerId: breakdownRequest?.customer,
              parentNode: '/reviews',
            }),
          );
          setAssigned(false);
          setCustomerPicked(false);
          setInProgress(false);
          setIsCompleted(true);
          // getDriverDetails('Completed')
          navigation.replace(RouteNames.rateDriverScreen, {
            quote: quote,
            driver: quote?.driver,
            requestId: item.breakdownRequestId,
            customerId: breakdownRequest?.customer,
            parentNode: '/reviews', // store in bookings review
          });
        }
      });
  };
  const getRideDataOnce = () => {
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/bookings/${
          item.breakdownRequestId
        }/status`,
      )
      .once('value', async snapshot => {
        const currentStatus = snapshot.toJSON();
        setStatus(currentStatus);
        if (currentStatus != 'Driver_Cancelled') rideStatusListener();
        if (currentStatus == 'Driver_Cancelled') {
          onRideCancelledByDriver();
        } else if (
          currentStatus == 'driver_started' ||
          currentStatus == 'Assigned'
        ) {
          setAssigned(true);
          focusOnMarkers();
        } else if (currentStatus == 'Arrived') {
          setAssigned(false);
          setCustomerPicked(true);
          focusOnMarkers();
        } else if (currentStatus == 'InProgress') {
          setAssigned(false);
          setCustomerPicked(false);
          setInProgress(true);
          focusOnMarkers();
        } else if (currentStatus == 'Completed') {
          await AsyncStorage.setItem(screen_routes.relocation_request, '3');
          await AsyncStorage.setItem(
            screen_routes.relocation_request_object,
            JSON.stringify({
              quote: quote,
              driver: driver,
              requestId: item.breakdownRequestId,
              customerId: breakdownRequest?.customer,
              parentNode: '/reviews',
            }),
          );
          setAssigned(false);
          setCustomerPicked(false);
          setInProgress(false);
          setIsCompleted(true);
          // getDriverDetails('Completed')
          navigation.replace(RouteNames.rateDriverScreen, {
            quote: quote,
            driver: quote?.driver,
            requestId: item.breakdownRequestId,
            customerId: breakdownRequest?.customer,
            parentNode: '/reviews', // store in bookings review
          });
        }
        setLoading(false);
      });
  };
  const driverLocationListener = () => {
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/bookings/${
          item.breakdownRequestId
        }/driver_location`,
      )
      .on('value', snapshot => {
        setDriverLocation(snapshot.toJSON());
      });
  };

  const onMessageButtonPress = () => {
    navigation.navigate(RouteNames.chatScreen, {
      quote: quote,
      breakdownRequestId: `${item.breakdownRequestId}`,
      refCollection: '/bookings/',
      relocateRequestId: `${item.breakdownRequestId}`,
    });
  };
  const onCallButtonPress = () => {
    Linking.openURL(`tel:${driver.phone}`);
  };
  const cancelRequest = async () => {
    console.log('cancel request');
    setLoading(true);
    const url = `${BASEURL}${ENDPOINTS.CANCEL_BREAKDOWN_REQUEST}/${quote.quote.requestId}/${item.breakdownRequestId}`;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(async response => {
        await AsyncStorage.multiRemove([
          screen_routes.relocation_request,
          screen_routes.relocation_request_object,
          screen_routes.relocation_request_object_id,
          screen_routes.relocation_request_time,
        ]);
        // await AsyncStorage.removeItem(screen_routes.relocation_request)
        // await AsyncStorage.removeItem(screen_routes.relocation_request_object)
        // await AsyncStorage.removeItem(screen_routes.relocation_request_object_id)
        // await AsyncStorage.removeItem(screen_routes.relocation_request_time)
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
        setLoading(false);
        axiosHandleError(
          error,
          'An error occured while cancelling the winch\nPlease try again later',
        );
      });
  };
  const onCancelPress = () => {
    if (inProgress) {
      Alert.alert(
        'Unable to cancel',
        'Cannot cancel Winch as it is in progress. Please contact Winchit helpdesk',
        [{text: 'OK'}],
      );
    } else {
      Alert.alert(
        'Cancel Winch',
        `${
          driver.is_internal
            ? 'You will be charged full amount paid'
            : ' Are you sure want to cancel the winch? You will be charged  10% of total'
        }`,
        [{text: 'No'}, {text: 'Yes', onPress: () => cancelRequest()}],
      );
    }
  };
  const onMapDirectionReady = result => {
    setEta(result.duration);
  };
  const focusOnMarkers = () => {
    if (breakdownRequest !== null && driverLocation !== null) {
      mapViewRef.current.fitToSuppliedMarkers(['1', '2', '3'], {
        animated: true,
        edgePadding: {
          top: responsiveHeight(10),
          right: responsiveWidth(20),
          bottom: responsiveHeight(10),
          left: responsiveWidth(20),
        },
      });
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
  const appStateHandler = async state => {
    if (state == 'active' && Platform.OS == 'android') {
      getRideDataOnce();
    }
  };
  useEffect(() => {
    // getDriverDetails()
    // getVehicleDetails()
    driverLocationListener();
    getRideDataOnce();
    // rideStatusListener()
    navigation.addListener('focus', () => {
      console.log('screen focused breakdown navigation');
      checkForMessages();
    });
    const listener = AppState.addEventListener('change', appStateHandler);
    return () => {
      listener.remove();
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/bookings/${
            item.breakdownRequestId
          }/driver_location`,
        )
        .off('value');
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/bookings/${
            item.breakdownRequestId
          }/status`,
        )
        .off('value');
    };
  }, []);
  useEffect(focusOnMarkers, [
    assigned,
    customerPicked,
    inProgress,
    breakdownRequest,
    status,
    driver,
    vehicle,
  ]);
  return (
    <View style={styles.container}>
      <Loader isLoading={loading} top={responsiveHeight(40)} />
      {breakdownRequest && driverLocation && (
        <MapView
          provider={PROVIDER_GOOGLE}
          trackViewChanges={false}
          followsUserLocation={true}
          customMapStyle={mapStyle}
          initialRegion={{
            latitude: location.location.latitude,
            longitude: location.location.longitude,
            longitudeDelta: 0.1,
            latitudeDelta: 0.1,
          }}
          showsUserLocation={driver?.is_internal ? false : true}
          showsMyLocationButton={false}
          loadingIndicatorColor={AppColor.defaultBackground}
          loadingEnabled={true}
          style={{height: responsiveHeight(92), width: width}}
          ref={mapViewRef}
          onLayout={focusOnMarkers}>
          <Marker
            key={'1'}
            zIndex={2}
            identifier="1"
            coordinate={{
              latitude: breakdownRequest.dropoff.location.coordinates[1],
              longitude: breakdownRequest.dropoff.location.coordinates[0],
            }}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent
              type="vehicle-dropoff"
              location={breakdownRequest.dropoff.address}
            />
          </Marker>
          <Marker
            coordinate={driverLocation}
            key={'2'}
            zIndex={4}
            identifier="2">
            <Image
              source={inProgress ? AppImages.truckWithCar : AppImages.truckIcon}
              style={{width: 20, height: 20}}
            />
          </Marker>

          {inProgress == false && (
            <Marker
              key={'3'}
              identifier="3"
              zIndex={6}
              coordinate={{
                latitude: breakdownRequest.pickup.location.coordinates[1],
                longitude: breakdownRequest.pickup.location.coordinates[0],
              }}
              anchor={{x: 0.11, y: 1.002}}>
              <MarkerComponent
                type="vehicle-pickup"
                location={breakdownRequest.pickup.address}
              />
            </Marker>
          )}
          {(assigned || customerPicked) && !driver?.is_internal && (
            <CustomMapViewDirections
              origin={{
                latitude: driverLocation.latitude,
                longitude: driverLocation.longitude,
              }}
              mapView={mapViewRef}
              strokeColor={AppColor.defaultBackground}
              destination={{
                latitude: breakdownRequest.pickup.location.coordinates[1],
                longitude: breakdownRequest.pickup.location.coordinates[0],
              }}
              onReady={onMapDirectionReady}
              glowColor={'blue'}
            />
          )}
          {inProgress && !driver?.is_internal && (
            <CustomMapViewDirections
              origin={{
                latitude: driverLocation.latitude,
                longitude: driverLocation.longitude,
              }}
              mapView={mapViewRef}
              strokeColor={'green'}
              destination={{
                latitude: breakdownRequest.dropoff.location.coordinates[1],
                longitude: breakdownRequest.dropoff.location.coordinates[0],
              }}
              onReady={onMapDirectionReady}
              glowColor="#013220
"
            />
          )}
        </MapView>
      )}
      {driver?.is_internal && (
        <>
          <View style={styles.Overlay} />
          <View style={styles.box}>
            <View>
              <Image
                source={AppImages.noTracking}
                style={{width: 20, height: 20, marginRight: 10}}
              />
            </View>
            <View>
              <Text style={styles.boxText}>Live tracking not available</Text>
              {/* <Text style={styles.boxTextp}>Live tracking is not available with this driver. Once you accept the quote, the driver will be at the pick up location at the time agreed.</Text> */}
            </View>
          </View>
        </>
      )}
      <View style={styles.mainView}>
        <TopBar
          buttonPress={() => {
            navigation.dispatch(DrawerActions.openDrawer());
          }}
          buttonIcon="menu"
          showVehicles={false}
          onMyLocationPress={animationToRegion}
        />
      </View>
      <BreakdownBottomSheet
        eta={eta}
        driverDetails={driver}
        rideDetails={breakdownRequest}
        vehicleDetails={vehicle}
        requestDetails={item}
        quoteDetails={quote}
        onMessagePress={onMessageButtonPress}
        onCallButtonPress={onCallButtonPress}
        onCancelPress={onCancelPress}
        unreadMessages={unreadMessages}
        rideStatus={status}
      />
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
export default connect(mapStateToProps, actions)(BreakdownNavigationScreen);
