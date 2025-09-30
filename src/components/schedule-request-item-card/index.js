import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {AppColor} from '../../constants/Colors';
import fonts from '../../constants/fonts';
import {Icon} from 'react-native-elements';
import moment from 'moment';
import styles from './styles';
import {RFValue} from 'react-native-responsive-fontsize';

import AllLocationsComponent from '../all-locations-component';
const ScheduleRequestItemCard = ({item, onPress}) => {
  console.log('item', item);
  const getCorrectStatusText = status => {
    if (status == 'Assigned') {
      return 'Quote Accepted';
    } else if (status == 'Cancelled') {
      return 'Cancelled';
    } else if (status == 'Completed') {
      return 'Completed';
    } else if (status == 'active' || status == 'pending') {
      return 'New';
    } else if (status == 'Expired') {
      return 'Expired';
    } else {
      return 'Quote Cancelled';
    }
  };
  const getdate = () => {
    if (item?.dropoffDate == undefined || item?.dropoffDate == null)
      return new Date(item?.createdAt);
    else return new Date(item?.dropoffDate);
  };
  return (
    <TouchableOpacity
      style={styles.mainContainer}
      activeOpacity={1}
      onPress={() => {
        onPress(item);
      }}>
      <View style={styles.quoteStatusAndVehicleContainer}>
        {item?.status == 'Cancelled' || item?.status == 'Expired' ? (
          <View style={styles.quoteStatusContainerCancelled}>
            <Text style={styles.quoteStatusTextCancelled}>
              {getCorrectStatusText(item?.status)}
            </Text>
          </View>
        ) : (
          <View
            style={[
              styles.quoteStatusContainer,
              (item?.status == 'active' || item?.status == 'pending') && {
                borderColor: '#4990E2',
                backgroundColor: '#EDEBFF',
              },
            ]}>
            <Text
              style={[
                styles.quoteStatusText,
                (item?.status == 'active' || item?.status == 'pending') && {
                  color: '#4990E2',
                },
              ]}>
              {getCorrectStatusText(item?.status)}
            </Text>
          </View>
        )}
        <View style={styles.vehicleDetailContainer}>
          <Text style={styles.vehicleDetailText}>
            {item?.vehicleMake || item?.vehicleRegistration
              ? item?.vehicleMake?.substring(0, 16)
              : 'Toyota'}
          </Text>

          {item?.vehicleRegistration && (
            <View style={styles.registrationDetailText}>
              <Text
                style={{
                  color: AppColor.white,
                  fontSize: RFValue(12),
                  fontFamily: fonts.medium,
                  fontWeight: 'bold',
                }}>
                {item?.vehicleRegistration?.substring(0, 9).toUpperCase()}
              </Text>
            </View>
          )}
          <Icon
            type="material-community"
            name="car-side"
            size={20}
            color={AppColor.defaultBackground}
          />
        </View>
      </View>
      <AllLocationsComponent
        vehiclePickup={item?.pickup?.address}
        vehicleDropoff={item?.dropoff?.address}
        keyPickup={item?.pickupKeys?.address}
        isKeyAtPickupLocation={item?.isKeyAtPickupLocation}
        allHighlighted={true}
      />
      <View style={styles.quoteStatusAndVehicleContainer}>
        <View style={styles.vehicleDetailContainer}>
          <Icon
            type="material-community"
            name="calendar"
            size={20}
            color={AppColor.defaultBackground}
          />
          <Text style={[styles.additionalText, {marginLeft: 8}]}>
            {moment(getdate(item?.dropoffDate)).format('Do MMM YYYY')}
          </Text>
        </View>
        <View style={styles.vehicleDetailContainer}>
          <Icon
            type="material-community"
            name="clock-time-four-outline"
            size={20}
            color={AppColor.defaultBackground}
          />
          <Text style={[styles.additionalText, {marginLeft: 8}]}>
            {moment(getdate(item?.dropoffDate)).format('hh:mm a')}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default ScheduleRequestItemCard;
