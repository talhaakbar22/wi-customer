// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Dimensions,
  Image,
  Alert,
  Linking,
  AppState,
  Platform,
  Text,
} from 'react-native';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import database from '@react-native-firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {connect, useDispatch, useSelector} from 'react-redux';
import {scale} from 'react-native-size-matters';
import {CommonActions, DrawerActions} from '@react-navigation/native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import axios from 'axios';
// Constants
import {BASEURL, ENDPOINTS, Path_Firebase} from '../../../config/Config';
import {AppImages} from '../../../assets/Images';
import {AppColor} from '../../../constants/Colors';
import screen_routes from '../../../config/screen_routes';
const {width} = Dimensions.get('screen');
import styles from './styles';
import RouteNames from '../../../constants/route-names';
// Helpers
import {axiosHandleError} from '../../../utils/helperFunctions';
// Components
import TopBar from '../../../components/top-bar-header';
import mapStyle from '../../../constants/mapsstyles';
import CustomerMapDirectoinView from '../../../components/map-view-directions';
import MarkerComponent from '../../../components/map-marker';
import RelocationBottomSheet from '../../../components/relocation/bottom-sheet';
import Loader from '../../../components/loader';
import {setAlertStatus} from '../../../redux/actions/alert-check-actions';

const InstantRelocationScreen = ({
  navigation,
  route,
  userData,
  vehicles,
  location,
}) => {
  const dispatch = useDispatch();
  const {item, driver} = route.params;
  const mapViewRef = useRef();
  const {alertStatus} = useSelector(state => state?.alertStatusReducer);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [eta, setEta] = useState('');
  const [vehicleDetails, setVehicleDetails] = useState(null);
  const [relocationRequest, setRelocationRequest] = useState(null);
  const [driverLocation, setDriverLocation] = useState(null);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const checkForMessages = () => {
    const promise = new Promise((resolve, reject) => {
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
            item.relocateRequestId
          }`,
        )
        .once('value', snapshot => {
          resolve(snapshot.val().driverId);
        });
    });
    promise.then(driverId => {
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + item.requestId,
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
  const getVehicleDetail = async vehicleId => {
    return new Promise(resolve => {
      axios
        .get(`${BASEURL}${ENDPOINTS.GET_VECHILE_DEAILS}/${vehicleId}`, {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        })
        .then(response => {
          setVehicleDetails({
            make: response.data.vehicle.make,
            registration: response.data.vehicle.registration,
          });
          resolve();
        })
        .catch(error => {
          resolve();
        });
    });
  };
  const getQuoteDetail = quoteId => {
    return new Promise(resolve => {
      axios
        .get(BASEURL + ENDPOINTS.GET_QUOTE_DETAILS + quoteId)
        .then(async response => {
          await getVehicleDetail(response.data.quote.vehicleId);
          resolve();
        })
        .catch(error => {
          resolve();
        });
    });
  };
  const focusOnMarkers = () => {
    mapViewRef.current.fitToSuppliedMarkers(['1', '2', '3', '4'], {
      edgePadding: {
        top: responsiveHeight(10),
        right: responsiveWidth(20),
        bottom: responsiveHeight(10),
        left: responsiveWidth(20),
      },
    });
  };
  const onMessageButtonPress = () => {
    console.log(item, 'item');
    navigation.navigate(RouteNames.chatScreen, {
      quote: item,
      refCollection: '/relocation_requests/',
      breakdownRequestId: `${item.requestId}`,
      relocateRequestId: `${item.relocateRequestId}`,
    });
  };
  const onCallButtonPress = () => {
    Linking.openURL(`tel:${driver.phone}`);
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
  const cancelAssignedRequest = async () => {
    setLoading(true);
    const url = `${BASEURL}${ENDPOINTS.CANCEL_RELOCATE_REQUEST}/${relocationRequest._id}/${item.relocateRequestId}`;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(async response => {
        if (response.status == 200) {
          await AsyncStorage.multiRemove([
            screen_routes.relocation_now_request,
            screen_routes.relocation_now_object,
            screen_routes.relocation_request_object_id,
          ]);
          // await AsyncStorage.removeItem(screen_routes.relocation_now_object)
          // await AsyncStorage.removeItem(screen_routes.relocation_now_request)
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
        }
      })
      .catch(error => {
        setLoading(false);
        axiosHandleError(
          error,
          'An error occured while canceling your Winch\nPlease try again',
        );
      });
  };
  const onCancelButtonPress = () => {
    if (
      status == 'keysPickedUp' ||
      status === 'InProgress' ||
      status === 'Completed'
    ) {
      Alert.alert(
        'Unable to cancel',
        'Cannot cancel Winch as it is in progress. Please contact Winchit helpdesk',
        [{text: 'OK'}],
      );
    } else {
      Alert.alert(
        'Cancel Winch',
        `${
          driver.is_internal
            ? 'You will be charged full amount paid'
            : ' Are you sure want to cancel the winch? You will be charged  50% of total'
        }`,
        [
          {
            text: 'No',
            style: 'cancel',
          },
          {
            text: 'Yes',
            onPress: () => cancelAssignedRequest(),
          },
        ],
      );
    }
  };
  const driverLocationListener = () => {
    // Driver Location Listener
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
          item.relocateRequestId
        }/driver_location`,
      )
      .on('value', snapshot => {
        setDriverLocation(snapshot.toJSON());
      });
  };
  const onRideCancelledByDriver = async () => {
    dispatch(setAlertStatus(true));
    if (!alertStatus) {
      Alert.alert(
        'Winch Cancelled',
        'Driver has decided to cancel the winch.',
        [
          {
            text: 'ok',
            onPress: async () => {
              dispatch(setAlertStatus(false));
              await AsyncStorage.multiRemove([
                screen_routes.relocation_now_request,
                screen_routes.relocation_now_object,
                screen_routes.relocation_request_object_id,
              ]);
              // await AsyncStorage.removeItem(screen_routes.relocation_now_object)
              // await AsyncStorage.removeItem(screen_routes.relocation_now_request)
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
    // Ride Status Listener
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
          item.relocateRequestId
        }/status`,
      )
      .on('value', async snapshot => {
        const rideStatus = snapshot.toJSON();
        if (rideStatus == 'Driver_Cancelled') {
          onRideCancelledByDriver();
        }
        if (rideStatus == 'Completed') {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: RouteNames.rateDriverScreen,
                  params: {
                    quote: item,
                    driver: driver,
                    requestId: item.relocateRequestId,
                    customerId: relocationRequest?.customer,
                    parentNode: '/relocation_reviews', // store in relocation review
                  },
                },
              ],
            }),
          );
        }
        setStatus(rideStatus);
      });
  };
  const getRideDetails = () => {
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
          item.relocateRequestId
        }`,
      )
      .once('value', async snapshot => {
        let data = snapshot.toJSON();
        await getQuoteDetail(data.selectedQuoteId);
        if (data?.status != 'Driver_Cancelled') rideStatusListener();
        if (data?.status == 'Driver_Cancelled') {
          onRideCancelledByDriver();
        }
        if (data.status == 'Completed') {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: RouteNames.rateDriverScreen,
                  params: {
                    quote: item,
                    driver: driver,
                    requestId: item.relocateRequestId,
                    customerId: relocationRequest?.customer,
                    parentNode: '/relocation_reviews', // store in relocation review
                  },
                },
              ],
            }),
          );
        }
        if (relocationRequest == null) {
          setRelocationRequest(data);
        }
        setLoading(false);
        if (data.status != status) {
          setStatus(data.status);
        }
        setDriverLocation(data?.driver_location ? data?.driver_location : null);
      });
  };
  const onMapRouteReady = result => {
    setEta(result.duration);
  };
  const getGoingToLocation = () => {
    if (relocationRequest != null) {
      if (relocationRequest.isKeyAtPickupLocation == 'Yes') {
        if (
          status === 'Assigned' ||
          status === 'Arrived' ||
          status === 'driver_started'
        ) {
          return 'vehiclePickup';
        } else if (status === 'InProgress' || status === 'Completed') {
          return 'vehicleDropoff';
        }
      } else {
        if (
          status === 'Assigned' ||
          status === 'Arrived' ||
          status === 'driver_started'
        ) {
          return 'keyPickup';
        } else if (status === 'keysPickedUp') {
          return 'vehiclePickup';
        } else if (status === 'InProgress' || status === 'Completed') {
          return 'vehicleDropoff';
        }
      }
    }
  };
  const appStateHandler = async state => {
    if (state == 'active' && Platform.OS == 'android') {
      getRideDetails();
    }
  };
  useEffect(() => {
    navigation.addListener('focus', () => {
      console.log('screen is focused reloacte now navigation');
      // getRideDetails()
      checkForMessages();
    });
    navigation.addListener('blur', () => {
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + item.requestId,
        )
        .off('value');
    });
    driverLocationListener();
    getRideDetails();
    // rideStatusListener()
    const listener = AppState.addEventListener('change', appStateHandler);
    return () => {
      listener.remove();
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + item.requestId,
        )
        .off('value');
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
            item.relocateRequestId
          }/status`,
        )
        .off('value');
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
            item.relocateRequestId
          }/driver_location`,
        )
        .off('value');
    };
  }, []);
  useEffect(focusOnMarkers, [status, relocationRequest]);
  return (
    <View style={{flex: 1}}>
      <Loader top={responsiveHeight(40)} isLoading={loading} />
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
        style={{height: responsiveHeight(95), width: width}}
        ref={mapViewRef}
        onLayout={focusOnMarkers}>
        {relocationRequest && (
          <>
            {status !== 'InProgress' && (
              <Marker
                key={'1'}
                zIndex={2}
                identifier={'1'}
                coordinate={{
                  latitude: relocationRequest.pickup.location.coordinates[1],
                  longitude: relocationRequest.pickup.location.coordinates[0],
                }}
                anchor={{x: 0.11, y: 1.002}}>
                <MarkerComponent
                  type="vehicle-pickup"
                  location={relocationRequest.pickup.address}
                />
              </Marker>
            )}
            {relocationRequest.isKeyAtPickupLocation == 'No' &&
              status !== 'InProgress' && (
                <Marker
                  key={'3'}
                  zIndex={6}
                  identifier={'3'}
                  coordinate={{
                    latitude:
                      relocationRequest.pickupKeys?.location?.coordinates[1],
                    longitude:
                      relocationRequest.pickupKeys?.location?.coordinates[0],
                  }}
                  anchor={{x: 0.11, y: 1.002}}>
                  <MarkerComponent
                    type="key-pickup"
                    location={relocationRequest.pickupKeys.address}
                  />
                </Marker>
              )}
            <Marker
              key={'2'}
              identifier={'2'}
              zIndex={4}
              coordinate={{
                latitude: relocationRequest.dropoff.location.coordinates[1],
                longitude: relocationRequest.dropoff.location.coordinates[0],
              }}
              anchor={{x: 0.11, y: 1.002}}>
              <MarkerComponent
                type="vehicle-dropoff"
                location={relocationRequest.dropoff.address}
              />
            </Marker>
            {driverLocation && !driver?.is_internal && (
              <Marker
                key={'4'}
                zIndex={8}
                identifier={'4'}
                coordinate={driverLocation}
                title={'Driver Location'}>
                <Image
                  source={
                    status == 'InProgress'
                      ? AppImages.truckWithCar
                      : AppImages.truckIcon
                  }
                  resizeMethod={'resize'}
                  resizeMode={'contain'}
                  style={{width: scale(20), height: scale(20)}}
                />
              </Marker>
            )}
            {(status === 'Assigned' ||
              status === 'Arrived' ||
              status === 'driver_started') &&
              !driver?.is_internal && (
                <CustomerMapDirectoinView
                  origin={driverLocation}
                  mapView={mapViewRef}
                  strokeColor={
                    relocationRequest.isKeyAtPickupLocation === 'Yes'
                      ? AppColor.defaultBackground
                      : 'red'
                  }
                  destination={
                    relocationRequest.isKeyAtPickupLocation === 'Yes'
                      ? {
                          latitude:
                            relocationRequest.pickup.location.coordinates[1],
                          longitude:
                            relocationRequest.pickup.location.coordinates[0],
                        }
                      : {
                          latitude:
                            relocationRequest.pickupKeys?.location
                              ?.coordinates[1],
                          longitude:
                            relocationRequest.pickupKeys?.location
                              ?.coordinates[0],
                        }
                  }
                  onReady={onMapRouteReady}
                />
              )}

            {status === 'keysPickedUp' && !driver?.is_internal && (
              <CustomerMapDirectoinView
                origin={driverLocation}
                mapView={mapViewRef}
                strokeColor={AppColor.defaultBackground}
                destination={{
                  latitude: relocationRequest.pickup.location.coordinates[1],
                  longitude: relocationRequest.pickup.location.coordinates[0],
                }}
                onReady={onMapRouteReady}
              />
            )}

            {(status === 'InProgress' || status === 'Completed') &&
              !driver?.is_internal && (
                <CustomerMapDirectoinView
                  origin={driverLocation}
                  mapView={mapViewRef}
                  strokeColor={'green'}
                  destination={{
                    latitude: relocationRequest.dropoff.location.coordinates[1],
                    longitude:
                      relocationRequest.dropoff.location.coordinates[0],
                  }}
                  onReady={onMapRouteReady}
                />
              )}
          </>
        )}
      </MapView>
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
      <RelocationBottomSheet
        rideDetails={item}
        driverDetails={driver}
        vehicleDetails={vehicleDetails}
        requestDetails={relocationRequest}
        eta={eta}
        unreadMessages={unreadMessages}
        onMessagePress={onMessageButtonPress}
        onCancelPress={onCancelButtonPress}
        rideStatus={status}
        onCallButtonPress={onCallButtonPress}
        goingToLocation={getGoingToLocation()}
        quoteDetails={route.params?.quote}
      />
      <View style={styles.mainView}>
        <TopBar
          buttonPress={() => {
            navigation.dispatch(DrawerActions.openDrawer());
          }}
          buttonIcon="menu"
          showVehicles={false}
          nav={navigation}
          onMyLocationPress={animationToRegion}
        />
      </View>
    </View>
  );
};
const mapStateToProps = state => {
  return {
    userData: state.userReducer,
    vehicles: state.vehicleReducer,
    location: state.locationReducer,
  };
};
export default connect(mapStateToProps)(InstantRelocationScreen);
