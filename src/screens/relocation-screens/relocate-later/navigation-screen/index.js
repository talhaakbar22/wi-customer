// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Dimensions,
  Alert,
  Image,
  Linking,
  AppState,
  Platform,
  Text,
} from 'react-native';
import {scale} from 'react-native-size-matters';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import database from '@react-native-firebase/database';
import {connect, useDispatch, useSelector} from 'react-redux';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CommonActions} from '@react-navigation/native';
import axios from 'axios';
// Constants
import {AppImages} from '../../../../assets/Images';
import {AppColor} from '../../../../constants/Colors';
const {height, width} = Dimensions.get('screen');
import {
  BASEURL,
  ENDPOINTS,
  GOOGLE_MAPS_APIKEY,
  Path_Firebase,
} from '../../../../config/Config';
import styles from './styles';
import RouteNames from '../../../../constants/route-names';
import mapStyle from '../../../../constants/mapsstyles';
// Helpers
import {axiosHandleError} from '../../../../utils/helperFunctions';
// Components
import TopBar from '../../../../components/top-bar-header';
import CustomerMapDirectoinView from '../../../../components/map-view-directions';
import MarkerComponent from '../../../../components/map-marker';
import RelocationBottomSheet from '../../../../components/relocation/bottom-sheet';
import Loader from '../../../../components/loader';
import {setAlertStatus} from '../../../../redux/actions/alert-check-actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import screen_routes from '../../../../config/screen_routes';

const RelocateLaterNavigationScreen = ({
  userData,
  location,
  navigation,
  route,
}) => {
  const dispath = useDispatch();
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
    if (
      item.firebase_id !== undefined &&
      item.firebase_id !== null &&
      item?.driverId?._id !== undefined &&
      item?.driverId?._id !== null
    ) {
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` +
            item.firebase_id,
        )
        .orderByChild('user/_id')
        .equalTo(item.driverId._id)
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
    }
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
  const onRideCancelledByDriver = async () => {
    dispath(setAlertStatus(true));
    if (!alertStatus) {
      Alert.alert(
        'Winch Cancelled',
        'Driver has decided to cancel the winch.',
        [
          {
            text: 'ok',
            onPress: async () => {
              await AsyncStorage.removeItem(screen_routes.relocateLaterObject);
              dispath(setAlertStatus(false));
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
        `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
          item.firebase_id
        }/status`,
      )
      .on('value', snapshot => {
        let status = snapshot.toJSON();
        if (status == 'Driver_Cancelled') {
          onRideCancelledByDriver();
        } else if (status == 'Completed') {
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
                    parentNode: '/relocation_schedule', // store in relocation review
                  },
                },
              ],
            }),
          );
        } else {
          setStatus(status);
        }
      });
  };
  const onGetRideDataOnce = () => {
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
          item.firebase_id
        }`,
      )
      .once('value', async snapshot => {
        let data = snapshot.toJSON();
        await getQuoteDetail(data.selectedQuoteId);
        // if (data?.status != "Driver_Cancelled") rideStatusListener()
        if (data?.status == 'Driver_Cancelled') {
          onRideCancelledByDriver();
        } else if (data?.status == 'Completed') {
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
                    parentNode: '/relocation_schedule', // store in relocation review
                  },
                },
              ],
            }),
          );
        } else {
          setRelocationRequest(data);
          setStatus(data.status);
          setDriverLocation(data.driver_location);
          focusOnMarkers();
          setLoading(false);
        }
      });
  };

  const driverLocationListener = () => {
    database()
      .ref(
        `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
          item.firebase_id
        }/driver_location`,
      )
      .on('value', snapshot => {
        setDriverLocation(snapshot.toJSON());
      });
  };
  const cancelRide = async () => {
    if (relocationRequest !== null) {
      setLoading(true);
      const url = `${BASEURL}${ENDPOINTS.CANCEL_RELOCATE_REQUEST}/${relocationRequest._id}/${item.firebase_id}`;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        })
        .then(async response => {
          await AsyncStorage.removeItem(screen_routes.relocateLaterObject);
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
            'An error occured while cancelling the winch\nPlease try again later',
          );
        });
    } else {
      alert(
        'An error occured while cancelling the winch\nPlease try again later',
      );
    }
  };
  const onMessagePress = () => {
    navigation.navigate(RouteNames.chatScreen, {
      refCollection: '/relocation_requests/',
      breakdownRequestId: item.firebase_id,
      relocateRequestId: item.firebase_id,
    });
  };
  const onCallButtonPress = () => {
    Linking.openURL(`tel:${driver.phone}`);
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
    }
    if (
      status === 'Assigned' ||
      status === 'Arrived' ||
      status === 'driver_started'
    ) {
      Alert.alert(
        'Cancel Winch',
        `${
          driver.is_internal
            ? 'You will be charged full amount paid'
            : ' Are you sure want to cancel the winch? You will be charged  50% of total amount'
        }`,
        [{text: 'No'}, {text: 'Yes', onPress: () => cancelRide()}],
      );
    }
  };
  const onMapDirectionReady = result => {
    setEta(result.duration);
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
  const animationToRegion = () => {
    focusOnMarkers();
    // mapViewRef.current.animateToRegion({
    //   latitude: location.location.latitude,
    //   longitude: location.location.longitude,
    //   longitudeDelta: 0.01,
    //   latitudeDelta: 0.01,
    // }, 1000)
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
    } else return 'vehiclePickup';
  };
  const appStateHandler = async state => {
    if (state == 'active' && Platform.OS == 'android') {
      onGetRideDataOnce();
    }
  };
  useEffect(() => {
    navigation.addListener('focus', () => {
      console.log('screen is focused relocate later navigation');
      checkForMessages();
    });
    navigation.addListener('blur', () => {
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` +
            item.firebase_id,
        )
        .off('value');
    });
    onGetRideDataOnce();
    rideStatusListener();
    driverLocationListener();
    const listener = AppState.addEventListener('change', appStateHandler);
    return () => {
      listener.remove();
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
            item.firebase_id
          }/driver_location`,
        )
        .off('value');
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/relocation_requests/${
            item.firebase_id
          }/status`,
        )
        .off('value');
      database()
        .ref(
          `${Path_Firebase == '' ? '' : Path_Firebase}/chats/` +
            item.firebase_id,
        )
        .off('value');
    };
  }, []);
  useEffect(focusOnMarkers, [status, relocationRequest, loading]);
  return (
    <View style={styles.container}>
      <Loader isLoading={loading} top={responsiveHeight(40)} />
      <MapView
        trackViewChanges={false}
        provider={PROVIDER_GOOGLE}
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
        loadingEnabled={true}
        loadingIndicatorColor={AppColor.defaultBackground}
        style={{
          height: height * 0.92,
          width: width,
        }}
        ref={mapViewRef}
        onLayout={focusOnMarkers}>
        {relocationRequest && (
          <>
            {status !== 'InProgress' && (
              <Marker
                key={'1'}
                identifier={'1'}
                zIndex={2}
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
                  identifier={'3'}
                  zIndex={6}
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
                identifier={'4'}
                zIndex={8}
                coordinate={driverLocation}
                title={'Driver Location'}
                description={`driverlocationname`}>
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
                  mapView={this.mapView}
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
                  onReady={onMapDirectionReady}
                />
              )}
            {status === 'keysPickedUp' && !driver?.is_internal && (
              <CustomerMapDirectoinView
                origin={driverLocation}
                strokeColor={AppColor.defaultBackground}
                destination={{
                  latitude: relocationRequest.pickup.location.coordinates[1],
                  longitude: relocationRequest.pickup.location.coordinates[0],
                }}
                onReady={onMapDirectionReady}
              />
            )}
            {(status === 'InProgress' || status === 'Completed') &&
              !driver?.is_internal && (
                <CustomerMapDirectoinView
                  origin={driverLocation}
                  strokeColor={'green'}
                  destination={{
                    latitude: relocationRequest.dropoff.location.coordinates[1],
                    longitude:
                      relocationRequest.dropoff.location.coordinates[0],
                  }}
                  onReady={onMapDirectionReady}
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
      <View style={styles.mainView}>
        <TopBar
          buttonPress={() => {
            navigation.goBack();
          }}
          buttonIcon="back"
          showVehicles={false}
          nav={navigation}
          onMyLocationPress={animationToRegion}
        />
      </View>
      <RelocationBottomSheet
        driverDetails={driver}
        vehicleDetails={vehicleDetails}
        requestDetails={relocationRequest}
        rideDetails={item?.selectedQuoteId}
        onMessagePress={onMessagePress}
        onCancelPress={onCancelButtonPress}
        onCallButtonPress={onCallButtonPress}
        eta={eta}
        unreadMessages={unreadMessages}
        rideStatus={status}
        goingToLocation={getGoingToLocation()}
      />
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
const actions = {};
export default connect(mapStateToProps, actions)(RelocateLaterNavigationScreen);
