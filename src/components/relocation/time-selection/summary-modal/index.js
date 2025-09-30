import React, {Component} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import {Divider} from 'react-native-paper';
import {AppColor} from '../../../../constants/Colors';
import AllLocationsComponent from '../../../all-locations-component';
import styles from './styles';
import Button from '../../../button-custom';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {setCouponInUse} from '../../../../redux/actions/userActions';
import {AppImages} from '../../../../assets/Images';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Icon} from 'react-native-elements';

const TimeSelectionSummaryModal = ({
  bottom,
  eta,
  additionalTextValue,
  onAdditionalTextChange,
  onGetQuotesPress,
  loading,
  iskeyoncurrentlocation,
  pickupLocationName,
  dropoffLocationName,
  keyLocationName,
  onHaveDiscountCodePress,
  couponDetails,
  car_access,
  roll_status,
  canVehicleStart,
  steering_status,
}) => {
  const dispatch = useDispatch();
  return (
    <View style={[styles.summaryBottomSheetContainer, {bottom: bottom}]}>
      <View style={styles.summaryDetailsContainer}>
        <Text style={styles.blackHeaderText}>Summary</Text>
        <AllLocationsComponent
          isKeyAtPickupLocation={iskeyoncurrentlocation ? 'Yes' : 'No'}
          vehiclePickup={pickupLocationName}
          vehicleDropoff={dropoffLocationName}
          keyPickup={keyLocationName}
          allHighlighted={true}
        />
        <Text style={styles.blackHeaderText}>Dropoff ETA</Text>
        <Text style={styles.timeText}>{eta !== null ? eta : '--:--'}</Text>
        <Divider style={styles.divider} />
        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.engine} style={styles.iconImage} />
          <View style={styles.row}>
            <Text style={[styles.headerText2, {maxWidth: responsiveWidth(65)}]}>
              Does your vehicle start and drive?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>
              {canVehicleStart}
            </Text>
          </View>
        </View>
        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.steeringIcon} style={styles.iconImage} />
          <View style={styles.row}>
            <Text style={[styles.headerText2, {maxWidth: responsiveWidth(60)}]}>
              Can your steering wheel turn freely?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>
              {steering_status}
            </Text>
          </View>
        </View>

        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.carrollIcon} style={styles.iconImage} />
          <View style={styles.row}>
            <Text style={[styles.headerText2, {maxWidth: responsiveWidth(65)}]}>
              Can your car roll?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>
              {roll_status}
            </Text>
          </View>
        </View>
        <View style={styles.questionAnswerContainer}>
          <Icon
            type="material-community"
            name="car-side"
            size={25}
            color={AppColor.defaultBackground}
          />

          <View style={styles.row}>
            <Text
              style={[
                styles.headerText2,
                {maxWidth: responsiveWidth(65), marginLeft: 7},
              ]}>
              Vehicle access?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>{car_access}</Text>
          </View>
        </View>
        <Text style={styles.blackHeaderText}>Notes</Text>
        <TextInput
          placeholderTextColor={'rgba(0,0,0,.4)'}
          placeholder="Type additional notes here (i.e information about key pick up, passengers, contact names… etc)"
          value={additionalTextValue}
          onChangeText={onAdditionalTextChange}
          multiline={true}
          numberOfLines={3}
          maxLength={200}
          style={styles.notesInputContainer}
        />
      </View>
      <TouchableOpacity
        disabled={loading}
        style={[
          styles.nextButton,
          {
            backgroundColor: loading
              ? AppColor.buttonDisableColor
              : AppColor.defaultBackground,
          },
        ]}
        onPress={() => onGetQuotesPress(null)}>
        <Text style={[styles.blackHeaderText, {color: AppColor.white}]}>
          Get Quotes
        </Text>
      </TouchableOpacity>
      {couponDetails ? (
        <View style={styles.couponAppliedContainer}>
          <Text style={styles.couponCodeText}>
            {couponDetails?.code}{' '}
            <Text style={styles.couponCodeAppliedText}>
              Discount Code Applied{' '}
            </Text>
            <Text
              style={styles.removeCodeText}
              onPress={() => {
                Alert.alert(
                  'Alert',
                  'Are you sure you want to remove the discount code?',
                  [
                    {
                      text: 'No',
                    },
                    {
                      text: 'Yes',
                      onPress: async () => {
                        await AsyncStorage.removeItem('inUseCoupon');
                        dispatch(setCouponInUse(null));
                      },
                    },
                  ],
                );
              }}>
              Remove Code
            </Text>
          </Text>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.discountCodeTextContainer}
          onPress={onHaveDiscountCodePress}>
          <Text style={styles.steeringWheelTurnAnswerText}>
            Have a discount code?
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default TimeSelectionSummaryModal;
