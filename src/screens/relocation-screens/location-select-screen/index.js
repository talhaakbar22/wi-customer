// Libraries
import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Text,
  Dimensions,
  Keyboard,
  ActivityIndicator,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  FlatList,
  Platform,
  SafeAreaView,
} from 'react-native';
import {connect} from 'react-redux';
import MapView, {PROVIDER_GOOGLE, Marker} from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import {getStatusBarHeight} from 'react-native-status-bar-height';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import Entypo from 'react-native-vector-icons/Entypo';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
// Constants
import {AppImages} from '../../../assets/Images';
import {AppColor} from '../../../constants/Colors';
import mapStyle from '../../../constants/mapsstyles';
const {height, width} = Dimensions.get('screen');
import styles from './styles';
import {GOOGLE_MAPS_APIKEY} from '../../../config/Config';
import RouteNames from '../../../constants/route-names';
// Helpers
import {
  getPlaceNameFromLatLong,
  getLatLongFromPlaceName,
  searchPlacesApi,
} from '../../../utils/helperFunctions';
// Components
import RelocationLocationSelector from '../../../components/relocation/location-selector';
import MarkerComponent from '../../../components/map-marker';
import TopBar from '../../../components/top-bar-header';
import RadioButton from '../../../components/radio-button-custom';

const RelocationLocationSelectScreen = ({navigation, route, location}) => {
  //   console.log('location', location);
  const {
    vehicleId,
    canCarAccess,
    canVehicleStart,
    canCarRoll,
    canSteeringWheelTurn,
  } = route.params;
  const mapViewRef = useRef();
  const [loading, setLoading] = useState(false);
  const [pickupLocation, setPickupLocation] = useState(null);
  const [pickupLocationName, setPickupLocationName] = useState('');
  const [dropOffLocation, setDropOffLocation] = useState(null);
  const [dropoffLocationName, setDropoffLocationName] = useState('');
  const [keyLocation, setKeyLocation] = useState(null);
  const [keyLocationName, setKeyLocationName] = useState(null);
  const [markers] = useState([{_id: '1'}, {_id: '2'}, {_id: '3'}]);
  const [showKeysModal, setShowKeysModal] = useState(false);
  const [isKeyOnCurrentLocation, setIsKeyOnCurrentLocation] = useState(false);
  const [showKeyLocationSelectList, setShowKeyLocationSelectList] =
    useState(false);
  const [autoFillLoading, setAutoFillLoading] = useState(false);
  const [autoFillListShow, setAutoFillListShow] = useState(false);
  const [placesList, setPlacesList] = useState([]);
  const [focusedInput, setFocusedInput] = useState(null);
  const [showRecentAddress, setShowRecentAddress] = useState(false);
  const [bottomSheetHeight, setBottomSheetHeight] = useState(false);
  const searchPlacesAutoComplete = async text => {
    setAutoFillLoading(true);
    setAutoFillListShow(true);
    setPlacesList([]);
    const loc = await searchPlacesApi(text, location.location);
    // console.log('value of loc got from helper : ' + JSON.stringify(loc));
    setAutoFillLoading(false);
    setAutoFillListShow(true);
    setPlacesList(loc);
  };
  const onYesNoPress = status => {
    setKeyLocation(null);
    setKeyLocationName('');
    setBottomSheetHeight(false);
    setShowKeyLocationSelectList(false);
    setIsKeyOnCurrentLocation(status);
  };
  const onKeyPickUpLocationChange = text => {
    setBottomSheetHeight(true);
    if (text.length > 2) {
      setKeyLocationName(text);
      searchPlacesAutoComplete(text);
      setShowKeyLocationSelectList(true);
    } else {
      setShowKeyLocationSelectList(false);
      setKeyLocationName(text);
    }
  };
  const onLocationInputFocus = focusOn => {
    setBottomSheetHeight(true);
    setFocusedInput(focusOn);
    if (focusOn == '3') setShowRecentAddress(true);
    if (focusOn == '2' && pickupLocation == null) setPickupLocationName('');
  };
  const setLocationText = async text => {
    setBottomSheetHeight(false);
    if (focusedInput === '1') {
      setLoading(true);
      setPickupLocationName(text);
      setAutoFillLoading(false);
      setAutoFillListShow(false);
      setPlacesList([]);
      setShowKeyLocationSelectList(false);
      const location = await getLatLongFromPlaceName(text);
      setPickupLocation({
        latitude: location.geometry.location.lat,
        longitude: location.geometry.location.lng,
      });
    } else if (focusedInput === '2') {
      setDropoffLocationName(text);
      setAutoFillLoading(false);
      setAutoFillListShow(false);
      setPlacesList([]);
      setShowKeyLocationSelectList(false);
      const location = await getLatLongFromPlaceName(text);
      setDropOffLocation({
        latitude: location.geometry.location.lat,
        longitude: location.geometry.location.lng,
      });
    } else {
      setKeyLocationName(text);
      setAutoFillLoading(false);
      setAutoFillListShow(false);
      setPlacesList([]);
      setShowKeyLocationSelectList(false);
      const location = await getLatLongFromPlaceName(text);
      setKeyLocation({
        latitude: location.geometry.location.lat,
        longitude: location.geometry.location.lng,
      });
    }
    setLoading(false);
  };
  const onItemSelect = item => {
    Keyboard.dismiss();
    setBottomSheetHeight(false);
    setLocationText(item.description);
  };
  const renderListItemPlacesList = ({item, index}) => {
    return (
      <TouchableOpacity
        style={styles.locationsFlatListItem}
        onPress={() => onItemSelect(item)}>
        <Entypo name={'location-pin'} size={22} color={'#0090FF'} />
        <Text style={styles.locationsFlatListText}>{item.description}</Text>
      </TouchableOpacity>
    );
  };
  const onNextButtonPress = () => {
    if (isKeyOnCurrentLocation) {
      setKeyLocation(pickupLocation);
      // setShowKeysModal(false)
      setKeyLocationName(pickupLocationName);
      navigation.navigate(RouteNames.relocationTimeSelectorScreen, {
        pickuplocation: pickupLocation,
        pickuplocationname: pickupLocationName,
        dropofflocation: dropOffLocation,
        dropofflocationname: dropoffLocationName,
        keylocation: pickupLocation,
        keylocationname: pickupLocationName,
        iskeyoncurrentlocation: isKeyOnCurrentLocation,
        vehicleId: vehicleId,
        canCarAccess: canCarAccess,
        canVehicleStart: canVehicleStart,
        canCarRoll: canCarRoll,
        canSteeringWheelTurn: canSteeringWheelTurn,
      });
    } else if (!isKeyOnCurrentLocation) {
      setShowKeysModal(false);
      navigation.navigate(RouteNames.relocationTimeSelectorScreen, {
        pickuplocation: pickupLocation,
        pickuplocationname: pickupLocationName,
        dropofflocation: dropOffLocation,
        dropofflocationname: dropoffLocationName,
        keylocation: keyLocation,
        keylocationname: keyLocationName,
        iskeyoncurrentlocation: isKeyOnCurrentLocation,
        vehicleId: vehicleId,
        canVehicleStart: canVehicleStart,
        canCarAccess: canCarAccess,
        canCarRoll: canCarRoll,
        canSteeringWheelTurn: canSteeringWheelTurn,
      });
    }
  };
  const moveToCurrentLocation = async () => {
    setLoading(true);
    const loc = await getPlaceNameFromLatLong(
      location.location.latitude,
      location.location.longitude,
    );
    setPickupLocationName(loc.formatted_address);
    setAutoFillLoading(false);
    setAutoFillListShow(false);
    setBottomSheetHeight(false);
    setPickupLocation({
      latitude: location.location.latitude,
      longitude: location.location.longitude,
    });
    setPlacesList([]);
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
  const onCurrentLocationUpdate = text => {
    setBottomSheetHeight(true);
    if (text.length > 2) {
      setPickupLocationName(text);
      searchPlacesAutoComplete(text);
    } else {
      setAutoFillListShow(false);
      setPickupLocationName(text);
    }
  };
  const onDropoffLocationUpdate = text => {
    setBottomSheetHeight(true);
    if (text.length > 2) {
      setDropoffLocationName(text);
      searchPlacesAutoComplete(text);
    } else {
      setAutoFillListShow(false);
      setDropoffLocationName(text);
    }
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
  const onNext = () => {
    if (dropoffLocationName.length > 0 && pickupLocationName.length > 0) {
      setShowKeysModal(true);
      focusOnMarkers();
    }
  };
  const onClearInput = inputToClear => {
    Keyboard.dismiss();
    setAutoFillListShow(false);
    setPlacesList([]);
    setBottomSheetHeight(false);
    if (inputToClear == 'Pickup') {
      setPickupLocation(null);
      setPickupLocationName('');
    } else if (inputToClear == 'Dropoff') {
      setDropOffLocation(null);
      setDropoffLocationName('');
    }
  };
  const onBackButtonPress = () => {
    if (showKeysModal) {
      setShowKeysModal(false);
    } else {
      navigation.goBack();
    }
  };
  const getCorrectMapHeight = () => {
    if (showKeysModal && !isKeyOnCurrentLocation) {
      if (Platform.OS == 'android') {
        return heightPercentageToDP(72.5);
      } else return heightPercentageToDP(69) + getStatusBarHeight();
    } else if (isKeyOnCurrentLocation) {
      if (Platform.OS == 'android') {
        return heightPercentageToDP(84);
      } else return heightPercentageToDP(78) + getStatusBarHeight();
    } else {
      if (Platform.OS == 'android') {
        return heightPercentageToDP(67);
      } else {
        if (height > 900) {
          return heightPercentageToDP(65) + getStatusBarHeight();
        } else {
          return heightPercentageToDP(62) + getStatusBarHeight();
        }
      }
    }
    // showkeysModal && !iskeyoncurrentlocation ?
    //   heightPercentageToDP(Platform.OS == 'android' ? 72.5 : 63 + getStatusBarHeight()) :
    //   iskeyoncurrentlocation ?
    //     heightPercentageToDP(Platform.OS == 'android' ? 84 : 78) :
    //     heightPercentageToDP(Platform.OS == 'android' ? 67 : 62)
  };
  const showBottomSheet = () => {
    if (showKeysModal == true) {
      return (
        <ImageBackground
          style={[
            styles.showMain,
            bottomSheetHeight && {
              height:
                Platform.OS == 'android'
                  ? responsiveHeight(56)
                  : responsiveHeight(100) - getStatusBarHeight(true),
              zIndex: 100,
            },
          ]}
          source={AppImages.blurBackground}>
          <Text style={styles.text}>Are the keys at the pick up location?</Text>
          <View style={styles.row}>
            <TouchableOpacity
              onPress={() => onYesNoPress(true)}
              style={styles.radioButtonContainer}>
              <RadioButton
                onPress={() => onYesNoPress(true)}
                selected={isKeyOnCurrentLocation}
              />
              <Text style={{...styles.hightlighttext, paddingHorizontal: 10}}>
                Yes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onYesNoPress(false)}
              style={styles.radioButtonContainer}>
              <RadioButton
                onPress={() => onYesNoPress(false)}
                selected={!isKeyOnCurrentLocation}
              />
              <Text style={{...styles.hightlighttext, paddingHorizontal: 10}}>
                No
              </Text>
            </TouchableOpacity>
          </View>
          {!isKeyOnCurrentLocation && (
            <View style={styles.enterLocationContainer}>
              <Text style={{...styles.text, marginBottom: 5}}>
                Location of key:
              </Text>
              <View style={styles.dateandtiempickbuton}>
                <TextInput
                  padding={10}
                  placeholder={'Enter current location'}
                  placeholderTextColor={AppColor.defaultBackground}
                  value={keyLocationName}
                  onChangeText={onKeyPickUpLocationChange}
                  style={styles.locationTextInput}
                  onFocus={() => onLocationInputFocus('3')}
                />
              </View>
            </View>
          )}
          {!bottomSheetHeight && (
            <TouchableOpacity
              disabled={
                isKeyOnCurrentLocation == true || keyLocation != null
                  ? false
                  : true
              }
              onPress={onNextButtonPress}
              style={[
                styles.nextButton,
                {
                  backgroundColor:
                    isKeyOnCurrentLocation || keyLocation != null
                      ? AppColor.defaultBackground
                      : 'gray',
                },
              ]}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          )}
          {showKeyLocationSelectList && (
            <View style={styles.locationsListContainer}>
              {autoFillLoading == true ? (
                <View style={styles.locationsListLoader}>
                  <ActivityIndicator color={'green'} size={'large'} />
                </View>
              ) : (
                <FlatList
                  bounces={false}
                  keyboardShouldPersistTaps={'always'}
                  style={styles.locationsFlatList}
                  data={placesList}
                  keyExtractor={(item, index) => index}
                  ItemSeparatorComponent={() => {
                    return (
                      <View style={styles.locationsFlatListItemSeparator} />
                    );
                  }}
                  renderItem={renderListItemPlacesList}
                />
              )}
            </View>
          )}
        </ImageBackground>
      );
    }
    return (
      <RelocationLocationSelector
        bottomSheetHeight={bottomSheetHeight}
        autoFillLoading={autoFillLoading}
        autoFillListShow={autoFillListShow}
        PlacesList={placesList}
        moveToCurrentLocation={moveToCurrentLocation}
        setLocationText={setLocationText}
        currentLocation={pickupLocationName}
        currentLocationUpdate={onCurrentLocationUpdate}
        focused={onLocationInputFocus}
        takeToLocation={dropoffLocationName}
        takeToLocationUpdate={onDropoffLocationUpdate}
        onNext={onNext}
        pickupLocationCoordinates={pickupLocation}
        dropOffLocationCoordinates={dropOffLocation}
        clearinput1={() => onClearInput('Pickup')}
        clearinput2={() => onClearInput('Dropoff')}
      />
    );
  };
  const animationToRegion = () => {
    const {latitude, longitude} = location.location;
    mapViewRef.current.animateToRegion(
      {
        latitude: latitude,
        longitude: longitude,
        longitudeDelta: 0.01,
        latitudeDelta: 0.01,
      },
      1000,
    );
  };
  useEffect(() => {
    Keyboard.addListener('keyboardDidHide', () => {
      setAutoFillListShow(false);
      setBottomSheetHeight(false);
    });
    return () => {
      // Keyboard.removeAllListeners()
    };
  }, []);
  return (
    <View style={styles.mainScreenContainer}>
      <View style={styles.topBarContainer}>
        <TopBar
          buttonPress={onBackButtonPress}
          buttonIcon={AppImages.backCircle}
          showVehicles={false}
          onMyLocationPress={animationToRegion}
        />
      </View>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator
            size={'large'}
            color={AppColor.defaultBackground}
          />
        </View>
      )}
      <MapView
        trackViewChanges={false}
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
        loadingEnabled={true}
        loadingIndicatorColor={AppColor.defaultBackground}
        style={{
          height: getCorrectMapHeight(),
          width: width,
        }}
        ref={mapViewRef}
        customMapStyle={mapStyle}
        onLayout={() => {
          focusOnMarkers();
        }}>
        {pickupLocation !== null && (
          <Marker.Animated
            key={'1'}
            zIndex={2}
            identifier={'1'}
            coordinate={{
              latitude: pickupLocation.latitude,
              longitude: pickupLocation.longitude,
            }}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent
              type="vehicle-pickup"
              location={pickupLocationName != '' && pickupLocationName}
            />
          </Marker.Animated>
        )}

        {dropOffLocation !== null && (
          <Marker.Animated
            key={'2'}
            zIndex={4}
            identifier={'2'}
            coordinate={{
              latitude: dropOffLocation.latitude,
              longitude: dropOffLocation.longitude,
            }}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent
              type="vehicle-dropoff"
              location={dropoffLocationName != '' && dropoffLocationName}
            />
          </Marker.Animated>
        )}

        {keyLocation !== null && pickupLocationName !== keyLocationName && (
          <Marker.Animated
            key={'3'}
            zIndex={6}
            identifier={'3'}
            coordinate={{
              latitude: keyLocation.latitude,
              longitude: keyLocation.longitude,
            }}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent
              type="key-pickup"
              location={keyLocationName != '' && keyLocationName}
            />
          </Marker.Animated>
        )}
        {pickupLocation !== null && dropOffLocation !== null && (
          <MapViewDirections
            origin={{
              latitude: pickupLocation.latitude,
              longitude: pickupLocation.longitude,
            }}
            destination={{
              latitude: dropOffLocation.latitude,
              longitude: dropOffLocation.longitude,
            }}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={3}
            strokeColor="green"
            optimizeWaypoints={true}
            onReady={() => {
              focusOnMarkers();
            }}
            onError={error => {
              // Toast.show('Failed to find a route')
            }}
          />
        )}

        {pickupLocation !== null && keyLocation !== null && (
          <MapViewDirections
            origin={{
              latitude: pickupLocation.latitude,
              longitude: pickupLocation.longitude,
            }}
            destination={{
              latitude: keyLocation.latitude,
              longitude: keyLocation.longitude,
            }}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeWidth={3}
            strokeColor="red"
            optimizeWaypoints={true}
            onReady={() => {
              focusOnMarkers();
            }}
            onError={error => {
              // Toast.show('Failed to find a route')
            }}
          />
        )}
      </MapView>
      {showBottomSheet()}
    </View>
  );
};
const mapStateToProps = state => {
  return {
    userdata: state.userReducer,
    vechiles: state.vechileReducer,
    location: state.locationReducer,
  };
};
export default connect(mapStateToProps)(RelocationLocationSelectScreen);
