import React, {Component} from 'react';
import {View, Text, Image, TouchableOpacity, Platform} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Icon} from 'react-native-elements';
import BottomSheet from '@gorhom/bottom-sheet';
import {RFValue} from 'react-native-responsive-fontsize';
import DriverDetailCard from '../../driver-detail-card';
import BottomSheetRideDetailsContainer from '../bottom-sheet-ride-details';
import styles from './styles';
import {height} from '../../../constants/Dimens';
const RelocationBottomSheet = ({
  driverDetails,
  rideDetails,
  onMessagePress,
  onCancelPress,
  eta,
  vehicleDetails,
  requestDetails,
  unreadMessages,
  rideStatus,
  onCallButtonPress,
  goingToLocation,
  quoteDetails,
}) => {
  console.log('🚀 ~ file: index.js:28 ~ rideStatus:', rideStatus);
  const getBottomSheetOpenedHeight = () => {
    let height = responsiveHeight(82);
    const screenHeight = responsiveHeight(100);
    if (screenHeight < 700) height = responsiveHeight(76);
    if (requestDetails?.isKeyAtPickupLocation == 'Yes') {
      if (screenHeight < 700) height = height - responsiveHeight(4.5);
      else height = height - responsiveHeight(6);
    }
    if (requestDetails?.notes == undefined || requestDetails?.notes == null) {
      height = height - responsiveHeight(8);
    }
    return Platform.OS == 'android'
      ? height
      : responsiveHeight(
          driverDetails?.is_internal
            ? requestDetails?.isKeyAtPickupLocation == 'Yes'
              ? 68
              : 75
            : requestDetails?.isKeyAtPickupLocation == 'Yes'
            ? 75
            : 80,
        );
  };
  return (
    <BottomSheet
      index={1}
      // detached={true}
      backgroundStyle={{backgroundColor: '#F8F8FF'}}
      snapPoints={[responsiveHeight(15), getBottomSheetOpenedHeight()]}>
      <View style={[styles.container]}>
        {driverDetails && (
          <DriverDetailCard
            onCallButtonPress={onCallButtonPress}
            driverDetails={driverDetails}
            unreadMessages={unreadMessages}
            onMessagePress={onMessagePress}
            showActionButtons={true}
            showCallOption={
              rideStatus == 'driver_started' ||
              rideStatus == 'Arrived' ||
              rideStatus == 'InProgress' ||
              rideStatus == 'Completed' ||
              rideStatus == 'keysPickedUp'
                ? true
                : false
            }
          />
        )}
        <BottomSheetRideDetailsContainer
          driverDetails={driverDetails}
          quoteDetails={quoteDetails}
          rideDetails={rideDetails}
          eta={eta}
          vehicleDetails={vehicleDetails}
          requestDetails={requestDetails}
          rideStatus={rideStatus}
          goingToLocation={goingToLocation}
        />
        <TouchableOpacity onPress={onCancelPress} style={styles.buttonCancel}>
          <Text style={styles.cancelButtonText}>Cancel Winch</Text>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
};
export default RelocationBottomSheet;
