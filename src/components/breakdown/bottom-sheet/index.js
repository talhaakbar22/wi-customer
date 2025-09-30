import React, {Component} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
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
const BreakdownBottomSheet = ({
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
  quoteDetails,
}) => {
  const getCorrectHeight = () => {
    const screenHeight = responsiveHeight(100);
    if (screenHeight < 700)
      return responsiveHeight(driverDetails?.is_internal ? 60 : 68);
    else return responsiveHeight(58);
  };
  return (
    <BottomSheet
      index={1}
      detached={true}
      backgroundStyle={{backgroundColor: '#F8F8FF'}}
      snapPoints={[responsiveHeight(18), getCorrectHeight()]}>
      <View style={styles.container}>
        {driverDetails && (
          <DriverDetailCard
            onCallButtonPress={onCallButtonPress}
            driverDetails={driverDetails}
            onMessagePress={onMessagePress}
            unreadMessages={unreadMessages}
            showActionButtons={true}
            showCallOption={
              rideStatus == 'driver_started' ||
              rideStatus == 'Arrived' ||
              rideStatus == 'InProgress' ||
              rideStatus == 'Completed'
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
        />
        <TouchableOpacity onPress={onCancelPress} style={styles.buttonCancel}>
          <Text style={styles.cancelButtonText}>Cancel Winch</Text>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
};
export default BreakdownBottomSheet;
