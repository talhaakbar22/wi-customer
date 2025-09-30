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
  TextInput,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import moment from 'moment';

import axios from 'axios';
import {Icon} from 'react-native-elements';
import {connect, useSelector} from 'react-redux';
import {Divider} from 'react-native-paper';
import getSymbolFromCurrency from 'currency-symbol-map';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {getStatusBarHeight} from 'react-native-status-bar-height';
// import Geolocation from "@react-native-community/geolocation";
navigator.geolocation = require('@react-native-community/geolocation');
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import DatePicker from 'react-native-date-picker';
// Constants
import {AppColor} from './../../../constants/Colors';
const {height} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS, GOOGLE_MAPS_APIKEY} from '../../../config/Config';
import fonts from '../../../constants/fonts';
import mapStyle from '../../../constants/mapsstyles';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
// Helpers
import {fetchPaymentSheetParams} from '../../../utils/payments';
import {
  axiosHandleError,
  getEtaFromLatLongs,
  getLatLongFromPlaceName,
} from '../../../utils/helperFunctions';
// Components
import VechilePicker from '../../../components/relocation/vehicle-selector';
import RelocateScheduleQuoteItem from '../../../components/relocate-schedule/quote-item';
import ActionButtons from '../../../components/relocate-schedule/action-buttons';
import CustomerMapDirectoinView from '../../../components/map-view-directions';
import RadioButton from '../../../components/radio-button-custom';
import MarkerComponent from '../../../components/map-marker';
import AllLocationsComponent from '../../../components/all-locations-component';
import Loader from '../../../components/loader';
import {TextInputNoIcon} from '../../../components/inputs-custom';
import {AppImages} from '../../../assets/Images';
import Button from '../../../components/button-custom';
import HeaderTitle from '../../../components/header-title';

const EditRelocateLaterBooking = ({route, navigation, location}) => {
  const {item} = route.params;
  const vehicles = useSelector(state => state?.vechileReducer);
  const userData = useSelector(state => state?.userReducer);
  const [autoPlacesQuery] = useState({
    key: GOOGLE_MAPS_APIKEY,
    language: 'en',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [ownVehicle, setOwnVehicle] = useState(true);
  const [registeration, setRegisteration] = useState('');
  const [makeAndModel, setMakeAndModel] = useState('');
  const [vehicleId, setVehicleId] = useState(
    vehicles.selected_vechile.vehicleId,
  );
  const [pickupLocation, setPickupLocation] = useState({
    latitude: item?.pickup?.location?.coordinates[1],
    longitude: item?.pickup?.location?.coordinates[0],
  });
  const [pickupLocationName, setPickupLocationName] = useState(
    item?.pickup?.address,
  );
  const [dropOffLocation, setDropOffLocation] = useState({
    latitude: item?.dropoff?.location?.coordinates[1],
    longitude: item?.dropoff?.location?.coordinates[0],
  });
  const [dropoffLocationName, setDropoffLocationName] = useState(
    item?.dropoff?.address,
  );
  const [keyLocation, setKeyLocation] = useState(
    item?.isKeyAtPickupLocation == 'Yes'
      ? null
      : {
          latitude: item?.pickupKeys?.location?.coordinates[1],
          longitude: item?.pickupKeys?.location?.coordinates[0],
        },
  );
  const [keyLocationName, setKeyLocationName] = useState(
    item?.pickupKeys?.address,
  );
  const [isKeyOnCurrentLocation, setIsKeyOnCurrentLocation] = useState(
    item?.isKeyAtPickupLocation == 'Yes' ? true : false,
  );
  const [pickerDate, setPickerDate] = useState(new Date(item?.dropoffDate));
  const [eta, setEta] = useState(null);
  const [notes, setNotes] = useState(item?.notes);
  const getdate = () => {
    if (item?.dropoffDate == undefined || item?.dropoffDate == null)
      return new Date(item?.createdAt);
    else return new Date(item?.dropoffDate);
  };
  const onBackButtonPress = () => {
    navigation.goBack();
  };
  const onOwnVehiclePress = () => {
    setOwnVehicle(!ownVehicle);
  };
  const onChangeVehiclePress = vehicle => {
    setVehicleId(vehicle.vehicleId);
  };
  const onYesNoPress = status => {
    setKeyLocation(null);
    setKeyLocationName('');

    setIsKeyOnCurrentLocation(status);
    setTimeout(() => {
      setPickupLocationName(pickupLocationName);
      setPickupLocation(pickupLocation);
    }, 500);
  };
  const onDateChange = data => {
    setPickerDate(data);
  };
  const onPickupListPress = async (data, description) => {
    setIsLoading(true);
    const location = await getLatLongFromPlaceName(data.description);
    setPickupLocationName(data.description);
    setPickupLocation({
      latitude: location.geometry.location.lat,
      longitude: location.geometry.location.lng,
    });
    setIsLoading(false);
  };
  const onKeyListPress = async (data, description) => {
    setIsLoading(true);
    const location = await getLatLongFromPlaceName(data.description);
    setKeyLocationName(data.description);
    setKeyLocation({
      latitude: location.geometry.location.lat,
      longitude: location.geometry.location.lng,
    });
    setIsLoading(false);
  };
  const onDropoffListPress = async (data, description) => {
    setIsLoading(true);
    const location = await getLatLongFromPlaceName(data.description);
    setDropoffLocationName(data.description);
    setDropOffLocation({
      latitude: location.geometry.location.lat,
      longitude: location.geometry.location.lng,
    });
    setIsLoading(false);
  };
  const onUpdateRidePress = vehicleId => {
    if (isKeyOnCurrentLocation == false && keyLocation == null) {
      alert('Please select your key pickup location');
    } else {
      setIsLoading(true);
      axios
        .put(
          BASEURL + ENDPOINTS.EDIT_RELOCATE_RIDE,
          {
            requestId: item?._id,
            dropoff_location: {
              lat: dropOffLocation.latitude,
              long: dropOffLocation.longitude,
              string: dropoffLocationName,
            },
            pickup_location: {
              lat: pickupLocation.latitude,
              long: pickupLocation.longitude,
              string: pickupLocationName,
            },
            pickupKeys_location: isKeyOnCurrentLocation
              ? null
              : {
                  lat: keyLocation.latitude,
                  long: keyLocation.longitude,
                  string: keyLocationName,
                },
            user_id: userData?.user?._id,
            vehicle_id: vehicleId,
            isKeyAtPickupLocation: isKeyOnCurrentLocation ? 'Yes' : 'No',
            dropoffDate: pickerDate,
            notes: notes,
          },
          {
            headers: {
              Authorization: `Bearer ${userData.token}`,
            },
          },
        )
        .then(response => {
          setIsLoading(false);
          Alert.alert(
            'Updated',
            'Your Winch request details have been successfully updated.',
            [
              {
                text: 'Ok',
                onPress: () => {
                  navigation.navigate(RouteNames.dashboard);
                },
              },
            ],
          );
        })
        .catch(error => {
          setIsLoading(false);
          axiosHandleError(
            error,
            'An error occured while updating your Winch\nPlease try again later',
          );
        });
    }
  };
  const onAddVehiclePress = () => {
    // return new Promise((resolve, reject) => {
    if (isKeyOnCurrentLocation == false && keyLocation == null) {
      alert('Please select your key pickup location');
    } else {
      if (registeration.length < 1) {
        alert('Registeration must be at least 2 characters');
      } else if (makeAndModel.length < 1) {
        alert('Make & Model must be at least 2 characters');
      } else {
        Keyboard.dismiss();
        setIsLoading(true);
        const url = BASEURL + ENDPOINTS.ADD_VECHILE;
        axios
          .post(
            url,
            {
              vehicleMake: makeAndModel,
              vehicleRegistration: registeration,
            },
            {
              headers: {
                Authorization: `Bearer ${userData.token}`,
              },
            },
          )
          .then(response => {
            setIsLoading(false);
            onUpdateRidePress(response.data.vehicle._id);
            // resolve(response.data.vehicle._id)
          })
          .catch(error => {
            setIsLoading(false);
            axiosHandleError(
              error,
              'An error occured while adding vehicle\nPlease try again later',
            );
            // reject()
          });
        // })
      }
    }
  };
  const renderRow = rowData => {
    // const title = rowData.description
    // const address = rowData.structured_formatting.secondary_text;
    return (
      <View>
        <Text style={{fontSize: 14, color: 'black'}}>
          {rowData.description}
        </Text>
      </View>
    );
  };
  useEffect(() => {
    const calculateTotalETA = async () => {
      if (
        pickerDate !== null &&
        pickupLocation !== null &&
        dropOffLocation !== null
      ) {
        setIsLoading(true);
        const etaPickupToDropoff = await getEtaFromLatLongs(
          pickupLocation,
          dropOffLocation,
        );
        if (keyLocation == null) {
          const finalTime = moment(pickerDate, 'HH:mm:ss').add(
            parseInt(etaPickupToDropoff),
            'seconds',
          );
          setEta(moment(finalTime).format('DD-MMM-YYYY hh:mm a'));
          setIsLoading(false);
        } else {
          const etaKeyToPickup = await getEtaFromLatLongs(
            keyLocation,
            pickupLocation,
          );
          const totalTime =
            parseInt(etaPickupToDropoff) + parseInt(etaKeyToPickup);
          const finalTime = moment(pickerDate, 'HH:mm:ss').add(
            parseInt(totalTime),
            'seconds',
          );
          setEta(moment(finalTime).format('DD-MMM-YYYY hh:mm a'));
          setIsLoading(false);
        }
      } else setIsLoading(false);
    };
    calculateTotalETA();
  }, [pickerDate, pickupLocation, dropOffLocation, keyLocation]);
  useEffect(() => {
    setTimeout(() => {
      setPickupLocationName(item?.pickup?.address);
      setDropoffLocationName(item?.dropoff?.address);
      if (item?.isKeyAtPickupLocation == 'No')
        setKeyLocationName(item?.pickupKeys?.address);
    }, 1000);
  }, []);
  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.scrollViewContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="always">
      <View style={styles.container}>
        <View></View>
        <HeaderTitle
          title="Edit Winch"
          onPress={() => navigation.goBack()}
          showMenuIcon={false}
        />
        <Loader isLoading={isLoading} top={responsiveHeight(40)} />
        <View style={styles.bottomSheetMainContainer}>
          <View style={styles.rideDetailsContainer}>
            <View style={{padding: 10, paddingBottom: 0}}>
              <Text style={styles.text}>Edit Vehicle</Text>
            </View>
            {/* <Divider bold={true} style={{ marginHorizontal: -10, marginTop: 5 }} /> */}
            <View style={styles.optionsContainer}>
              <TouchableOpacity
                style={styles.radioButtonContainer}
                onPress={onOwnVehiclePress}>
                <RadioButton
                  selected={ownVehicle}
                  onPress={onOwnVehiclePress}
                />
                <Text style={styles.radioButtonTitle}>Own Vehicle</Text>
                <VechilePicker
                  onChange={onChangeVehiclePress}
                  initialValue={{
                    vehicleId: item?.vehicleId,
                    make_model: item?.vehicleMake,
                    registration_no: item?.vehicleRegistration,
                  }}
                />
              </TouchableOpacity>
            </View>
            <View style={[styles.optionsContainer, {marginTop: 0}]}>
              <TouchableOpacity
                onPress={onOwnVehiclePress}
                style={styles.radioButtonContainer}>
                <RadioButton
                  selected={!ownVehicle}
                  onPress={onOwnVehiclePress}
                />
                <Text style={styles.radioButtonTitle}>Another Vehicle</Text>
              </TouchableOpacity>
            </View>
            {ownVehicle == false && (
              <View style={styles.vehicleGetDataContainer}>
                <TextInputNoIcon
                  value={registeration}
                  onChangeText={setRegisteration}
                  autoCapitalize="characters"
                  returnKeyType="done"
                  placeholder="Car registration number"
                  style={styles.textInputContainer}
                />
                <TextInputNoIcon
                  value={makeAndModel}
                  onChangeText={setMakeAndModel}
                  autoCapitalize="characters"
                  returnKeyType="done"
                  placeholder="Car make and model"
                  style={styles.textInputContainer}
                />
              </View>
            )}
            <Divider
              bold={true}
              style={{
                marginHorizontal: -10,
                marginBottom: 10,
                marginTop: ownVehicle == false ? 10 : 0,
              }}
            />
            <Text style={[styles.text, {marginLeft: 10}]}>
              Are the keys at the pick up location?
            </Text>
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
            <View style={styles.locationAllDataContainer}>
              <View style={styles.locationIconsMainContainer}>
                <Image
                  source={
                    isKeyOnCurrentLocation == true
                      ? AppImages.locationCarIcon
                      : AppImages.locationKeyIcon
                  }
                  style={styles.imageIconStyle}
                />
                <View style={styles.greySmallDot} />
                <View style={styles.greySmallDot} />
                {isKeyOnCurrentLocation == false && (
                  <>
                    <View style={styles.greySmallDot} />
                    <View style={styles.greySmallDot} />
                    <Image
                      source={AppImages.locationCarIcon}
                      style={styles.imageIconStyle}
                    />
                    <View style={styles.greySmallDot} />
                    <View style={styles.greySmallDot} />
                  </>
                )}
                <View style={styles.greySmallDot} />
                <View style={styles.greySmallDot} />
                <Image
                  source={AppImages.locationDropoffIcon}
                  style={styles.imageIconStyle}
                />
              </View>
              <View style={styles.locationTextMainContainer}>
                {isKeyOnCurrentLocation == true ? (
                  <GooglePlacesAutocomplete
                    placeholder="Enter Pickup Location"
                    // currentLocation={true}
                    // currentLocationLabel="Current Location"
                    onPress={onPickupListPress}
                    styles={{
                      container: {
                        zIndex: 100,
                      },
                      listView: {
                        position: 'absolute',
                        top: responsiveHeight(7),
                        zIndex: 100,
                        backgroundColor: AppColor.white,
                      },
                    }}
                    query={autoPlacesQuery}
                    textInputProps={{
                      style: [
                        styles.textInputContainer,
                        {
                          width: responsiveWidth(70),
                          paddingLeft: 10,
                          marginTop: -2.5,
                          color: AppColor.textColor,
                        },
                      ],
                      value: pickupLocationName,
                      onChangeText: setPickupLocationName,
                    }}
                    renderRow={renderRow}
                  />
                ) : (
                  <GooglePlacesAutocomplete
                    placeholder="Enter Key Location"
                    // currentLocation={true}
                    // currentLocationLabel="Current Location"
                    onPress={onKeyListPress}
                    styles={{
                      container: {
                        zIndex: 100,
                      },
                      listView: {
                        position: 'absolute',
                        top: responsiveHeight(7),
                        zIndex: 100,
                        backgroundColor: AppColor.white,
                        maxHeight: responsiveHeight(30),
                      },
                    }}
                    query={autoPlacesQuery}
                    textInputProps={{
                      style: [
                        styles.textInputContainer,
                        {
                          width: responsiveWidth(70),
                          paddingLeft: 10,
                          color: AppColor.textColor,
                        },
                      ],
                      value: keyLocationName,
                      onChangeText: setKeyLocationName,
                    }}
                    renderRow={renderRow}
                  />
                )}
                {/* <TextInputNoIcon
                                    value={keyLocationName}
                                    onChangeText={setKeyLocationName}
                                    returnKeyType="done"
                                    placeholder="Enter Key Location"
                                    style={[styles.textInputContainer, { marginTop: 0, width: responsiveWidth(70) }]}
                                    textInputStyle={{ width: responsiveWidth(60) }}
                                /> */}
                {/* <TextInputNoIcon
                                    value={pickupLocationName}
                                    onChangeText={setPickupLocationName}
                                    returnKeyType="done"
                                    placeholder="Enter Pickup Location"
                                    style={[styles.textInputContainer, { marginTop: 5, width: responsiveWidth(70) }]}
                                    textInputStyle={{ width: responsiveWidth(60) }}
                                /> */}
                {isKeyOnCurrentLocation === false && (
                  <GooglePlacesAutocomplete
                    placeholder="Enter Pickup Location"
                    onPress={onPickupListPress}
                    styles={{
                      container: {
                        zIndex: 99,
                      },
                      listView: {
                        position: 'absolute',
                        top: responsiveHeight(7),
                        zIndex: 99,
                        backgroundColor: AppColor.white,
                      },
                    }}
                    query={autoPlacesQuery}
                    textInputProps={{
                      style: [
                        styles.textInputContainer,
                        {
                          width: responsiveWidth(70),
                          paddingLeft: 10,
                          color: AppColor.textColor,
                        },
                      ],
                      value: pickupLocationName,
                      onChangeText: setPickupLocationName,
                    }}
                    renderRow={renderRow}
                  />
                )}
                {/* <TextInputNoIcon
                                    value={dropoffLocationName}
                                    onChangeText={setDropoffLocationName}
                                    returnKeyType="done"
                                    placeholder="Enter Dropoff Location"
                                    style={[styles.textInputContainer, { marginTop: 5, width: responsiveWidth(70) }]}
                                    textInputStyle={{width: responsiveWidth(60)}}
                                /> */}
                <GooglePlacesAutocomplete
                  placeholder="Enter Dropoff Location"
                  onPress={onDropoffListPress}
                  styles={{
                    container: {
                      zIndex: 98,
                    },
                    listView: {
                      position: 'absolute',
                      top: responsiveHeight(7),
                      zIndex: 98,
                      backgroundColor: AppColor.white,
                    },
                  }}
                  query={autoPlacesQuery}
                  textInputProps={{
                    style: [
                      styles.textInputContainer,
                      {
                        width: responsiveWidth(70),
                        paddingLeft: 10,
                        color: AppColor.textColor,
                      },
                    ],
                    value: dropoffLocationName,
                    onChangeText: setDropoffLocationName,
                  }}
                  renderRow={renderRow}
                />
              </View>
            </View>
            <Divider
              bold={true}
              style={{marginHorizontal: -10, marginTop: 10}}
            />
            <View style={{padding: 10, paddingBottom: 0}}>
              <Text style={styles.text}>Edit Date & Time</Text>
            </View>
            <DatePicker
              date={pickerDate}
              minimumDate={new Date(item?.dropoffDate)}
              onDateChange={onDateChange}
              textColor={AppColor.defaultBackground}
              selectedItemTextColor={AppColor.defaultBackground}
              format24={true}
              hideIndicator={true}
              itemTextSize={RFValue(23)}
              selectedItemTextSize={RFValue(23)}
              selectedItemTextFontFamily={'ProximaNova-Medium'}
              style={styles.datePicker}
            />
            <Divider
              bold={true}
              style={{marginHorizontal: -10, marginTop: 10}}
            />
            <View style={{padding: 10, paddingBottom: 0}}>
              <Text style={styles.text}>Drop off ETA</Text>
            </View>
            <Text style={styles.additionalText}>{eta}</Text>
            <View style={{padding: 10, paddingBottom: 0}}>
              <Text style={styles.text}>Notes</Text>
            </View>
            <TextInput
              placeholderTextColor={'rgba(0,0,0,.4)'}
              placeholder="Type additional notes here (i.e information about key pick up, passengers, contact names… etc)"
              value={notes}
              onChangeText={setNotes}
              multiline={true}
              numberOfLines={3}
              maxLength={200}
              style={styles.notesInputContainer}
            />
            <Button
              backgroundColor={AppColor.defaultBackground}
              height={height * 0.05}
              borderRadius={30}
              justifyContent="center"
              alignSelf="center"
              marginTop={height * 0.03}
              disabled={isLoading}
              width={responsiveWidth(80)}
              onPress={() => {
                if (ownVehicle) onUpdateRidePress(vehicleId);
                else onAddVehiclePress();
              }}
              borderColor={AppColor.defaultBackground}
              borderWidth={1}
              text="Update"
              textColor="white"
              fontSize={RFValue(14)}
            />
          </View>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
};
const mapStateToProps = state => {
  return {
    userData: state.userReducer,
    vechiles: state.vechileReducer,
    location: state.locationReducer,
  };
};
export default connect(mapStateToProps)(EditRelocateLaterBooking);
