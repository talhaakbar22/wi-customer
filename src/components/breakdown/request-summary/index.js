import React, {useEffect, useState} from 'react';
import {
  Text,
  TouchableOpacity,
  Image,
  View,
  Dimensions,
  Alert,
} from 'react-native';
import {AppImages} from '../../../assets/Images';
const {height, width} = Dimensions.get('screen');
import {AppColor} from '../../../constants/Colors';
import {RFValue} from 'react-native-responsive-fontsize';
import Button from '../../../components/button-custom';

import styles from './styles';
import AllLocationsComponent from '../../all-locations-component';
import {Divider} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BASEURL, ENDPOINTS} from '../../../config/Config';
import {setCouponInUse} from '../../../redux/actions/userActions';
import axios from 'axios';
import {axiosHandleError} from '../../../utils/helperFunctions';
import * as Animatable from 'react-native-animatable';
import fonts from '../../../constants/fonts';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Icon} from 'react-native-elements';
const BreakDownRequestSummary = ({
  pickupAddress,
  dropOffAddress,
  selectedImage,
  selectedCause,
  pessengers,
  canSterringwillTurn,
  carRoll,
  canCarAccess,
  canVehicleStart,
  submit_booking,
  breakDownIssueButton,
  next,
  onLayout,
  eta,
  noOfPessengers,
  onHaveDiscountCodePress,
  animation,
}) => {
  const dispatch = useDispatch();
  const vehicles = useSelector(state => state.vechileReducer);
  const userData = useSelector(state => state.userReducer);
  const getCouponDetails = async () => {
    try {
      const coupon = await AsyncStorage.getItem('inUseCoupon');
      if (coupon != null && coupon != undefined) {
        const {data} = await axios.post(
          BASEURL + ENDPOINTS.VALIDATE_DISCOUNT_CODE,
          {code: JSON.parse(coupon).code},
          {headers: {Authorization: `Bearer ${userData.token}`}},
        );
        if (data?.status == false) {
          await AsyncStorage.removeItem('inUseCoupon');
          dispatch(setCouponInUse(null));
          alert(
            'The applied coupon code is invalid.\nTry another discount code',
          );
        } else dispatch(setCouponInUse(data.coupon));
      }
    } catch (error) {
      dispatch(setCouponInUse(null));
      axiosHandleError(
        error,
        'An error occured while getting coupon details.\nPlease relaunch the app.',
      );
    }
  };
  useEffect(() => {
    getCouponDetails();
  }, []);
  return (
    <Animatable.View
      duration={250}
      animation={animation}
      style={styles.summaryBottomSheetContainer}
      onLayout={onLayout}>
      <View style={styles.summaryDetailsContainer}>
        <Text
          style={[
            styles.blackHeaderText,
            {fontFamily: fonts.bold, fontSize: responsiveFontSize(1.85)},
          ]}>
          Summary
        </Text>
        <AllLocationsComponent
          isKeyAtPickupLocation={'Yes'}
          vehiclePickup={pickupAddress}
          vehicleDropoff={dropOffAddress}
          allHighlighted={true}
        />
        <View
          style={[
            styles.detailsMainRowContainer,
            {marginTop: responsiveHeight(1.5)},
          ]}>
          <View style={styles.detailsContainer}>
            <Text style={styles.blackHeaderText}>Dropoff ETA</Text>
            <Text style={styles.timeText}>{eta !== null ? eta : '--:--'}</Text>
          </View>
          <View style={styles.detailsContainer}>
            <Text style={styles.blackHeaderText}>Breakdown Type</Text>
            <Text style={styles.timeText}>{selectedCause}</Text>
          </View>
        </View>
        <View style={styles.detailsMainRowContainer}>
          <View style={styles.detailsContainer}>
            <Text style={styles.blackHeaderText}>Vehicle</Text>
            <Text style={styles.timeText} numberOfLines={2}>
              {vehicles?.selected_vechile?.make_model +
                ' - ' +
                vehicles?.selected_vechile?.registration_no}
            </Text>
          </View>
          <View style={styles.detailsContainer}>
            <Text style={styles.blackHeaderText}>Number of passengers</Text>
            <Text style={styles.timeText}>{noOfPessengers}</Text>
          </View>
        </View>
        <Divider style={styles.divider} />
        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.engine} style={styles.iconImage} />
          <View style={styles.row}>
            <Text
              style={[styles.blackHeaderText, {maxWidth: responsiveWidth(65)}]}>
              {' '}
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
            <Text
              style={[styles.blackHeaderText, {maxWidth: responsiveWidth(65)}]}>
              Can your steering wheel turn freely?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>
              {canVehicleStart}
            </Text>
          </View>
        </View>

        <View style={styles.questionAnswerContainer}>
          <Image source={AppImages.carrollIcon} style={styles.iconImage} />
          <View style={styles.row}>
            <Text
              style={[styles.blackHeaderText, {maxWidth: responsiveWidth(65)}]}>
              Can your car roll?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>{carRoll}</Text>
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
                styles.blackHeaderText,
                {maxWidth: responsiveWidth(65), marginLeft: 5},
              ]}>
              Vehicle access?
            </Text>
            <Text style={styles.steeringWheelTurnAnswerText}>
              {canCarAccess}
            </Text>
          </View>
        </View>
      </View>

      <Button
        backgroundColor={AppColor.defaultBackground}
        height={responsiveHeight(6)}
        borderRadius={20}
        justifyContent="center"
        marginTop={responsiveHeight(1)}
        onPress={() => {
          submit_booking ? null : next(null);
        }}
        borderColor={
          breakDownIssueButton
            ? AppColor.defaultBackground
            : AppColor.buttonDisableColor
        }
        borderWidth={0}
        disable={submit_booking}
        text="Get Quotes"
        textColor="white"
        fontSize={RFValue(14)}
        marginBottom={responsiveHeight(1)}
        // marginBottom={height < 700 ? responsiveHeight(3) : responsiveHeight(1)}
      />
      {userData?.couponInUse == null && (
        <TouchableOpacity
          style={styles.discountCodeTextContainer}
          onPress={onHaveDiscountCodePress}>
          <Text style={styles.steeringWheelTurnAnswerText}>
            Have a discount code?
          </Text>
        </TouchableOpacity>
      )}
      {userData?.couponInUse !== null && (
        <View style={styles.couponAppliedContainer}>
          <Text style={styles.couponCodeText}>
            {userData?.couponInUse?.code}{' '}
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
      )}
      {/* {
                userData?.couponInUse ? (
                    <View style={styles.couponAppliedContainer} >
                        <Text style={styles.couponCodeText} >
                            {userData?.couponInUse?.code}{' '}
                            <Text style={styles.couponCodeAppliedText}>
                                Discount Code Applied{' '}
                            </Text>
                            <Text style={styles.removeCodeText} onPress={() => {
                                Alert.alert('Alert', 'Are you sure you want to remove the discount code?', [{
                                    text: 'No',
                                }, {
                                    text: 'Yes',
                                    onPress: async () => {
                                        await AsyncStorage.removeItem('inUseCoupon')
                                        dispatch(setCouponInUse(null))
                                    }
                                }])
                            }} >
                                Remove Code
                            </Text>
                        </Text>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.discountCodeTextContainer} onPress={onHaveDiscountCodePress} >
                        <Text style={styles.steeringWheelTurnAnswerText} >
                            Have a discount code?
                        </Text>
                    </TouchableOpacity>
                )
            } */}
    </Animatable.View>
  );
};

export default BreakDownRequestSummary;
