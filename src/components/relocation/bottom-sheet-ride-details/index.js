import getSymbolFromCurrency from 'currency-symbol-map';
import React, {Component, isValidElement, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Image,
  Pressable,
  Dimensions,
} from 'react-native';
import {Icon} from 'react-native-elements';
import {Divider} from 'react-native-paper';
import {AppImages} from '../../../assets/Images';
import {AppColor} from '../../../constants/Colors';
import {height} from '../../../constants/Dimens';
import {
  calculateDiscount,
  minutesIntoHoursAndMinutes,
} from '../../../utils/helperFunctions';
import AllLocationsComponent from '../../all-locations-component';
import styles from './styles';
import {RFValue} from 'react-native-responsive-fontsize';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import Entypo from 'react-native-vector-icons/Entypo';
import fonts from '../../../constants/fonts';
const BottomSheetRideDetailsContainer = ({
  driverDetails,
  rideDetails,
  eta,
  vehicleDetails,
  requestDetails,
  rideStatus,
  goingToLocation,
  quoteDetails,
}) => {
  console.log('driverDetails', driverDetails);
  console.log(
    'requestDetails details inside bottomsheetridedetailscontainer',
    requestDetails,
  );
  console.log(
    'requestDetails details inside bottomsheetridedetailscontainer',
    rideDetails,
  );
  const getContainerHeight = () => {
    let containerHeight = responsiveHeight(46);
    if (height < 700) {
      containerHeight = responsiveHeight(50);
    }
    if (height > 850) containerHeight = responsiveHeight(43);
    if (requestDetails?.notes == undefined || requestDetails?.notes == null) {
      if (height < 700) {
        containerHeight = containerHeight - responsiveHeight(7);
      } else {
        containerHeight = containerHeight - responsiveHeight(8);
      }
    }
    if (requestDetails?.isKeyAtPickupLocation == 'Yes') {
      containerHeight = containerHeight - responsiveHeight(5);
    }
    return containerHeight;
  };

  const [elementVisible, setElementVisible] = useState(false);

  const handlePinPress = pin => {
    console.log('pin is here>>>>>>>>', pin);
    setElementVisible(!elementVisible);
    console.log('visibility of element', elementVisible);
  };
  const getCorrectStatusText = () => {
    if (rideStatus == 'Assigned') {
      return 'Winch not started';
    } else if (
      rideStatus == 'driver_started' &&
      requestDetails?.isKeyAtPickupLocation == 'Yes'
    ) {
      return 'En route to vehicle pickup';
    } else if (
      rideStatus == 'driver_started' &&
      requestDetails?.isKeyAtPickupLocation !== 'Yes'
    ) {
      return 'En route to key pickup';
    } else if (
      rideStatus == 'Arrived' &&
      requestDetails?.isKeyAtPickupLocation == 'Yes'
    ) {
      return 'Arrived at vehicle pickup';
    } else if (
      rideStatus == 'Arrived' &&
      requestDetails?.isKeyAtPickupLocation !== 'Yes'
    ) {
      return 'Arrived at key pickup';
    } else if (rideStatus == 'keysPickedUp') {
      return 'En route to vehicle pickup';
    } else if (rideStatus == 'InProgress') {
      return 'En route to vehicle dropoff';
    }
  };
  const {width, height} = Dimensions.get('window');
  return (
    <View style={[styles.rideDetailsContainer]}>
      <View style={styles.quoteStatusContainer}>
        <Text style={styles.quoteStatusText}>{getCorrectStatusText()}</Text>
      </View>

      <AllLocationsComponent
        isKeyAtPickupLocation={requestDetails?.isKeyAtPickupLocation}
        keyPickup={requestDetails?.pickupKeys?.address}
        vehiclePickup={requestDetails?.pickup?.address}
        vehicleDropoff={requestDetails?.dropoff?.address}
        goingToLocation={goingToLocation}
      />

      <View style={styles.rideSubDetailsMainContainer}>
        <View style={styles.rideSubDetailsContainer}>
          <View style={styles.detailContainer}>
            <View style={styles.headerHighlightedContainer}>
              <Text style={styles.headerHighlightedTextWithVehicle}>Truck</Text>
              <Icon
                type="material-community"
                name="tow-truck"
                size={18}
                color={AppColor.white}
              />
            </View>
            <Text style={styles.additionalText} numberOfLines={1}>
              {vehicleDetails?.make}
            </Text>
          </View>
          <View style={styles.detailContainer}>
            <Text style={styles.headerHighlightedText}>Registration No.</Text>
            <Text style={styles.additionalText} numberOfLines={1}>
              {vehicleDetails?.registration}
            </Text>
          </View>
        </View>
        <View style={styles.rideSubDetailsContainer}>
          <View style={styles.detailContainer}>
            <Text style={styles.headerText}>Amount Paid</Text>

            <Text style={[styles.additionalText, {marginRight: 5}]}>
              {getSymbolFromCurrency('GBP')}
              {rideDetails?.price_after_discount
                ? rideDetails?.price_after_discount + 5
                : parseFloat(rideDetails?.price).toFixed(2)}
            </Text>
            {requestDetails?.price_after_discount && (
              <Text style={[styles.gretTextLineCut, {fontSize: RFValue(10)}]}>
                {getSymbolFromCurrency('GBP')}
                {parseFloat(rideDetails?.price).toFixed(0)}
              </Text>
            )}
            <Text style={styles.dateText}></Text>
          </View>

          {!driverDetails?.is_internal && (
            <View style={styles.detailContainer}>
              <Text style={styles.headerText}>ETA</Text>
              <Text style={styles.additionalText}>
                {minutesIntoHoursAndMinutes(eta)}
                {/* {eta} */}
              </Text>
            </View>
          )}
        </View>
        {!driverDetails?.is_internal && (
          <View style={styles.rideSubDetailsContainer}>
            <View style={styles.detailContainer}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Text style={styles.headerText}>Customer PIN</Text>
                <TouchableOpacity
                  style={{
                    height: 14,
                    width: 14,
                    borderRadius: 20,
                    borderColor: AppColor.hightlightColor,
                    borderWidth: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginLeft: 4,
                  }}
                  onPress={() => handlePinPress(requestDetails?.pin)}>
                  <Text
                    style={[
                      //   styles.headerText,
                      {color: AppColor.defaultBackground, fontSize: 10},
                    ]}>
                    ?
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.additionalText}>{requestDetails?.pin}</Text>
            </View>
          </View>
        )}
        <Divider style={styles.divider} />
        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.engine} style={styles.iconImage} />
          <View style={styles.row}>
            <Text style={[styles.headerText, {maxWidth: responsiveWidth(65)}]}>
              Does your vehicle start and drive?
            </Text>
            <Text
              style={{...styles.steeringWheelTurnAnswerText, marginLeft: 8}}>
              {requestDetails?.vehicle_start_status}
            </Text>
          </View>
        </View>
        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.steeringIcon} style={styles.iconImage} />
          <View style={styles.row}>
            <Text style={[styles.headerText, {maxWidth: responsiveWidth(65)}]}>
              Can your steering wheel turn freely?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>
              {requestDetails?.steering_status}
            </Text>
          </View>
        </View>

        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.carrollIcon} style={styles.iconImage} />
          <View style={styles.row}>
            <Text style={[styles.headerText, {maxWidth: responsiveWidth(65)}]}>
              Can your car roll?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>
              {requestDetails?.roll_status}
            </Text>
          </View>
        </View>
        <View style={styles.questionAnswerContainer}>
          <Icon
            type="material-community"
            name="car-side"
            size={24}
            style={styles.iconImage}
            color={AppColor.defaultBackground}
          />

          <View style={styles.row}>
            <Text
              style={[
                styles.headerText,
                {maxWidth: responsiveWidth(65), marginLeft: 1},
              ]}>
              Vehicle access?
            </Text>
            <Text
              style={{...styles.steeringWheelTurnAnswerText, marginLeft: 0}}>
              {requestDetails?.car_access}
            </Text>
          </View>
        </View>
      </View>

      {requestDetails?.notes && (
        <>
          <Divider style={styles.divider} />
          <View
            style={[
              styles.additionalNotesContainer,
              {marginTop: responsiveHeight(0.25)},
            ]}>
            <Text style={styles.headerText}>Notes</Text>
            <Text style={[styles.additionalText]} numberOfLines={2}>
              {requestDetails?.notes}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.showMoreContainer}
            onPress={() => {
              Alert.alert('Notes', requestDetails?.notes);
            }}>
            <Text style={[styles.additionalText]} numberOfLines={2}>
              Show more
            </Text>
            <Icon
              type="feather"
              name={'chevron-down'}
              size={RFValue(14)}
              color={'#717171'}
            />
          </TouchableOpacity>
        </>
      )}
      {elementVisible && (
        <View
          style={{
            flex: 1,
            backgroundColor: AppColor.hightlightColor,

            paddingVertical: 8,

            height: height,
            width: width,
            overflow: 'hidden',
            position: 'absolute',
            alignSelf: 'center',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            bottom: 100,
            marginHorizontal: 10,
            elevation: 5,
            zIndex: 99999,
            top: -height * 0.1,

            paddingVertical: 14,
            // height: 2000,
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 10,
              //   justifyContent: 'space-between',
            }}>
            <TouchableOpacity
              style={{
                height: 20,
                width: 20,
                borderRadius: 20,
                backgroundColor: AppColor.white,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => setElementVisible(!elementVisible)}>
              <Entypo
                name="cross"
                size={14}
                color={AppColor.defaultBackground}
              />
            </TouchableOpacity>
            <View style={{marginLeft: width / 3.3}}>
              <Text
                style={{
                  fontFamily: fonts.bold,
                  color: '#fff',
                  fontSize: RFValue(14),
                  alignSelf: 'center',
                }}>
                Customer Pin
              </Text>
            </View>
          </View>
          <View style={{alignSelf: 'center', marginVertical: 8}}>
            {/* <Text style={{color: AppColor.white, fontSize: 14}}>
              {requestDetails?.pin}
            </Text> */}
          </View>
          <View
            style={{
              backgroundColor: AppColor.white,
              flex: 1,
              paddingHorizontal: 10,

              //   borderTopLeftRadius: 10,
              //   borderTopRightRadius: 10,
            }}>
            <View style={{paddingTop: 10, backgroundColor: AppColor.white}}>
              <Text
                style={{
                  color: 'black',
                  fontSize: RFValue(14),
                  fontWeight: '500',
                  marginVertical: 5,
                  marginTop: 12,
                }}>
                What’s a PIN?
              </Text>
              <Text
                style={[
                  styles.headerText,
                  {
                    marginTop: 10,
                    fontSize: responsiveFontSize(1.6),
                    fontFamily: fonts.regular,
                  },
                ]}>
                A PIN is a number you use to verify your Winch. The Winchit app
                will give you a new PIN for each Winch.
              </Text>
            </View>
            <View style={{paddingTop: 10, backgroundColor: AppColor.white}}>
              <Text
                style={{
                  color: 'black',
                  fontSize: RFValue(14),
                  fontWeight: '500',
                  marginVertical: 5,
                }}>
                Why do I need a PIN?
              </Text>
              <Text
                style={[
                  styles.headerText,
                  {
                    marginTop: 10,
                    fontSize: responsiveFontSize(1.6),
                    fontFamily: fonts.regular,
                  },
                ]}>
                PINs help make sure you connect with the right driver and you
                are completely satisfied with the transportation of your
                vehicle.
              </Text>
            </View>
            <View
              style={{
                paddingTop: 10,

                backgroundColor: AppColor.white,
              }}>
              <Text
                style={{
                  color: 'black',
                  fontSize: RFValue(14),
                  fontWeight: '500',
                  marginVertical: 5,
                }}>
                How do I use my PIN?
              </Text>
              <Text
                style={[
                  styles.headerText,
                  {
                    marginTop: 10,
                    fontSize: responsiveFontSize(1.6),
                    fontFamily: fonts.regular,
                  },
                ]}>
                Share your PIN, in person or via our messaging feature in the
                app, once your driver has unloaded your vehicle at your drop off
                destination. Your driver will only be able to complete your
                Winch after entering the PIN.
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};
export default BottomSheetRideDetailsContainer;
