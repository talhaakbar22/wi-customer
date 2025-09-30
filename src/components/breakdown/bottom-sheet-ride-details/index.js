//import liraries
import getSymbolFromCurrency from 'currency-symbol-map';
import React, {Component} from 'react';
import {View, Text, Image} from 'react-native';
import {Icon} from 'react-native-elements';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {AppImages} from '../../../assets/Images';
import {AppColor} from '../../../constants/Colors';
import {
  calculateDiscount,
  minutesIntoHoursAndMinutes,
} from '../../../utils/helperFunctions';
import styles from './styles';
// create a component
const BottomSheetRideDetailsContainer = ({
  driverDetails,
  rideDetails,
  eta,
  vehicleDetails,
  requestDetails,
  rideStatus,
  quoteDetails,
}) => {
  console.log('driverDetails', driverDetails);
  const getCorrectStatusText = () => {
    if (rideStatus == 'Assigned') {
      return 'Winch not started';
    } else if (rideStatus == 'driver_started') {
      return 'En route to vehicle pickup';
    } else if (rideStatus == 'Arrived') {
      return 'Arrived at vehicle pickup';
    } else if (rideStatus == 'InProgress') {
      return 'En route to vehicle dropoff';
    }
  };
  const getCorrectHeight = () => {
    const screenHeight = responsiveHeight(100);
    if (screenHeight < 700) return responsiveHeight(38.75);
    else return responsiveHeight(35);
  };
  return (
    <View style={[styles.rideDetailsContainer]}>
      <View style={styles.quoteStatusContainer}>
        <Text style={styles.quoteStatusText}>{getCorrectStatusText()}</Text>
      </View>
      <View style={styles.rideSubDetailsMainContainer}>
        {!driverDetails?.is_internal && (
          <View style={styles.rideSubDetailsContainer}>
            <View style={styles.detailContainer}>
              <Text style={styles.headerText}>ETA</Text>
              <Text style={styles.additionalText}>
                {minutesIntoHoursAndMinutes(eta)}
              </Text>
            </View>
            <View style={styles.detailContainer}>
              <Text style={styles.headerText}>Customer PIN</Text>
              <Text style={styles.additionalText}>{rideDetails?.pin}</Text>
            </View>
          </View>
        )}
        <View style={styles.rideSubDetailsContainer}>
          <View style={styles.detailContainer}>
            <Text style={styles.headerText}>Breakdown Type</Text>
            <Text style={styles.additionalText}>
              {rideDetails?.breakdownType}
            </Text>
          </View>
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
            <Text
              style={[
                styles.additionalText,
                {marginTop: responsiveHeight(0.35)},
              ]}
              numberOfLines={1}>
              {vehicleDetails?.make}
            </Text>
          </View>
        </View>
        <View style={styles.rideSubDetailsContainer}>
          <View style={styles.detailContainer}>
            <Text style={styles.headerText}>Amount Paid</Text>
            <Text style={styles.additionalText}>
              {getSymbolFromCurrency('GBP')}{' '}
              {quoteDetails?.quote?.coupon
                ? calculateDiscount(
                    requestDetails?.price,
                    quoteDetails?.quote?.coupon?.discount_type,
                    quoteDetails?.quote?.coupon?.discount_amount,
                  )
                : requestDetails?.price}
            </Text>
          </View>
          <View style={styles.detailContainer}>
            <Text style={styles.headerHighlightedText}>Truck Reg.</Text>
            <Text
              style={[
                styles.additionalText,
                {marginTop: responsiveHeight(0.35)},
              ]}
              numberOfLines={1}>
              {vehicleDetails?.registration}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.questionContainer}>
        <Image
          source={AppImages.engine}
          resizeMode="contain"
          style={styles.imageStyle}
        />
        <View>
          <Text style={styles.headerText}>
            Does your vehicle start and drive?
          </Text>
          <Text style={styles.blueText}>
            {rideDetails?.vehicle_start_status}
          </Text>
        </View>
      </View>
      <View style={styles.questionContainer}>
        <Image
          source={AppImages.steeringIcon}
          resizeMode="contain"
          style={styles.imageStyle}
        />
        <View>
          <Text style={styles.headerText}>
            Can your steering wheel turn freely?
          </Text>
          <Text style={styles.blueText}>{rideDetails?.steering_status}</Text>
        </View>
      </View>

      <View style={styles.questionContainer}>
        <Image
          source={AppImages.carrollIcon}
          resizeMode="contain"
          style={styles.imageStyle}
        />
        <View>
          <Text style={styles.headerText}>Can your car roll?</Text>
          <Text style={styles.blueText}>{rideDetails?.roll_status}</Text>
        </View>
      </View>
      <View style={styles.questionContainer}>
        <Icon
          type="material-community"
          name="car-side"
          size={25}
          color={AppColor.defaultBackground}
        />

        <View>
          <Text style={{...styles.headerText, marginLeft: 7}}>
            Vehicle access?
          </Text>
          <Text style={{...styles.blueText, marginLeft: 7}}>
            {rideDetails?.car_access}
          </Text>
        </View>
      </View>
    </View>
  );
};
export default BottomSheetRideDetailsContainer;
