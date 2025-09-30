// Libraries
import React, {useEffect} from 'react';
import {View, Text, TouchableOpacity, SafeAreaView, Image} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
// Constants
import styles from './styles';
import {BASEURL, ENDPOINTS} from '../../../config/Config';
// Helpers
import {setCouponInUse} from '../../../redux/actions/userActions';
import {axiosHandleError} from '../../../utils/helperFunctions';
// Components
import HeaderTitle from '../../../components/header-title';
import {Icon} from 'react-native-elements';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {AppColor} from '../../../constants/Colors';
import {AppImages} from '../../../assets/Images';
import RouteNames from '../../../constants/route-names';
import fonts from '../../../constants/fonts';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const PromoScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const couponDetails = useSelector(state => state.userReducer?.couponInUse);
  const token = useSelector(state => state.userReducer?.token);
  const getCouponDetails = async () => {
    try {
      const coupon = await AsyncStorage.getItem('inUseCoupon');
      if (coupon != null && coupon != undefined) {
        const {data} = await axios.post(
          BASEURL + ENDPOINTS.VALIDATE_DISCOUNT_CODE,
          {code: JSON.parse(coupon).code},
          {headers: {Authorization: `Bearer ${token}`}},
        );
        if (data?.status == false) {
          await AsyncStorage.removeItem('inUseCoupon');
          dispatch(setCouponInUse(null));
          alert(
            'The applied coupon code is invalid.\nTry another discount code',
          );
        } else {
          dispatch(setCouponInUse(data.coupon));
        }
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
    navigation.addListener('focus', getCouponDetails);
  }, []);

  const coupencode = couponDetails?.code;
  console.log(coupencode);
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <HeaderTitle onPress={() => navigation.goBack()} title="Promo Codes" />
      </View>
      <TouchableOpacity
        style={styles.promoCodeEnterContainer}
        onPress={() => navigation.navigate(RouteNames.enterPromoCodeScreen)}>
        <View
          style={[
            styles.promoCodeSubContainer,
            {
              borderWidth: couponDetails ? 0.4 : 0,
              paddingHorizontal: couponDetails ? 5 : 0,
              paddingVertical: couponDetails ? 5 : 0,
              borderRadius: couponDetails ? 5 : 0,
              borderColor: couponDetails ? '#D0D0D0' : null,
            },
          ]}>
          <Icon
            name="ios-pricetag-outline"
            type="ionicon"
            size={responsiveFontSize(3.5)}
            color={AppColor.greyColor}
          />
          <Text
            style={{
              color: AppColor.textColor,
              fontSize: responsiveFontSize(1.75),
              fontFamily: fonts.regular,
              width: responsiveWidth(70),
              marginLeft: responsiveWidth(2),
              textAlignVertical: 'center',
            }}>
            {couponDetails ? `${coupencode}` : 'Enter Promo Code'}
          </Text>
          {!couponDetails ? (
            <Icon
              name="right"
              type="ant-design"
              size={responsiveFontSize(2.5)}
              color={AppColor.textColor}
            />
          ) : (
            <Icon
              name="close"
              type="ant-design"
              size={responsiveFontSize(2.5)}
              color={AppColor.textColor}
            />
          )}
        </View>
      </TouchableOpacity>
      <Text
        style={{
          color: '#717171',
          fontFamily: fonts.regular,
          marginTop: 8,
          marginLeft: responsiveWidth(5),
        }}>
        The Promo will be applied to your next Winch
      </Text>
      <Image
        style={{
          width: responsiveWidth(30),
          height: responsiveWidth(30),
          resizeMode: 'contain',
          alignSelf: 'center',
          marginTop: responsiveHeight(20),
        }}
        source={
          couponDetails
            ? AppImages.promoCodeAppliedScreenItem
            : AppImages.promoCodeScreenItem
        }
      />
      <Text
        style={{
          fontSize: responsiveFontSize(2),
          color: AppColor.textColor,
          fontFamily: fonts.softsemibold,
          alignSelf: 'center',
          marginTop: responsiveHeight(1.5),
          maxWidth: responsiveWidth(35),
          textAlign: 'center',
          height: hp(25),
        }}>
        {couponDetails
          ? `${couponDetails?.code} promo Code applied`
          : 'Your Promo Code will appear here'}
      </Text>
      <TouchableOpacity
        //   disabled={isLoading || couponCode?.length < 1}
        onPress={() => {
          navigation.navigate(RouteNames.enterPromoCodeScreen);
        }}
        style={styles.buttonCancel}>
        <Text style={styles.buttonText}>Apply</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
export default PromoScreen;
