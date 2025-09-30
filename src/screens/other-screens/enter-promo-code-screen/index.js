// Libraries
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useSelector, useDispatch} from 'react-redux';
import {Icon} from 'react-native-elements';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {HelperText} from 'react-native-paper';
import axios from 'axios';
// Constants
import styles from './styles';
import {BASEURL, ENDPOINTS} from '../../../config/Config';
// Helpers
import {setCouponInUse} from '../../../redux/actions/userActions';
// Components
import HeaderTitle from '../../../components/header-title';
import {AppColor} from '../../../constants/Colors';
import {AppImages} from '../../../assets/Images';
import {axiosHandleError} from '../../../utils/helperFunctions';
import Loader from '../../../components/loader';
import RouteNames from '../../../constants/route-names';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import fonts from '../../../constants/fonts';

const EnterPromoCodeScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const couponDetails = useSelector(state => state.userReducer?.couponInUse);
  const token = useSelector(state => state.userReducer?.token);
  const [couponCode, setCouponCode] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  console.log(couponCode);
  const onApplyButtonPress = async () => {
    if (couponCode?.length > 1) {
      try {
        setIsError(false);
        setIsLoading(true);
        const {data} = await axios.post(
          BASEURL + ENDPOINTS.VALIDATE_DISCOUNT_CODE,
          {code: couponCode},
          {headers: {Authorization: `Bearer ${token}`}},
        );
        if (data?.status == false) {
          await AsyncStorage.removeItem('inUseCoupon');
          setIsLoading(false);
          setIsError(true);
        } else {
          console.log(data?.coupon);
          dispatch(setCouponInUse(data?.coupon));
          setCouponCode(data?.coupon?.code);
          await AsyncStorage.setItem(
            'inUseCoupon',
            JSON.stringify(data?.coupon),
          );
          Alert.alert(
            'Success',
            'The Promo code successfully applied. It will be used on your next Winch',
            [
              {
                text: 'Ok',
                onPress: () => navigation.navigate(RouteNames.dashboard),
              },
            ],
          );
          setIsLoading(false);
        }
      } catch (error) {
        setIsError(true);
        setIsLoading(false);
        axiosHandleError(
          error,
          'An error occured while validating your discount code.\nPlease try again later',
        );
      }
    }
  };
  const [alreadyAppliedPromocode, setAlreadyAppliedPromocode] = useState('');
  const getCouponDetails = async () => {
    try {
      setIsLoading(true);
      const coupon = await AsyncStorage.getItem('inUseCoupon');
      console.log(coupon);
      if (coupon != null && coupon != undefined) {
        const {data} = await axios.post(
          BASEURL + ENDPOINTS.VALIDATE_DISCOUNT_CODE,
          {code: JSON.parse(coupon).code},
          {headers: {Authorization: `Bearer ${token}`}},
        );
        if (data?.status == false) {
          await AsyncStorage.removeItem('inUseCoupon');
          dispatch(setCouponInUse(null));
          setCouponCode('');
          alert(
            'The applied coupon code is invalid.\nTry another discount code',
          );
        } else {
          setCouponCode(data.coupon?.code);
          dispatch(setCouponInUse(data.coupon));
          setAlreadyAppliedPromocode(data.coupon?.code);
        }
      }
      setIsLoading(false);
    } catch (error) {
      dispatch(setCouponInUse(null));
      setCouponCode('');
      setIsLoading(false);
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
    <KeyboardAwareScrollView
      contentContainerStyle={styles.scrollViewContainer}
      showsVerticalScrollIndicator={false}>
      <SafeAreaView style={styles.container}>
        <Loader isLoading={isLoading} top={responsiveHeight(40)} />
        <View style={styles.headerContainer}>
          <HeaderTitle
            onPress={() => navigation.goBack()}
            title="Enter Promo Code"
          />
        </View>
        <View style={styles.countryPickerInputContainer}>
          <Icon
            name="ios-pricetag-outline"
            type="ionicon"
            size={responsiveFontSize(2.5)}
            color={AppColor.greyColor}
          />
          {/* <Icon type='fontisto' name='locked' color="grey" size={responsiveFontSize(2.5)} /> */}
          <TextInput
            placeholder={'Promo Code'}
            style={styles.passwordInputText}
            placeholderTextColor="grey"
            value={couponCode}
            onChangeText={text => {
              setCouponCode(text);
              setIsError(false);
            }}
            secureTextEntry={false}
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={onApplyButtonPress}
          />
          <TouchableOpacity
            onPress={async () => {
              await AsyncStorage.removeItem('inUseCoupon');
              dispatch(setCouponInUse(null));
              setCouponCode('');
              setIsError(false);
            }}>
            <Icon
              type="ionicon"
              name={'close-circle'}
              color="grey"
              size={responsiveFontSize(3)}
            />
          </TouchableOpacity>
        </View>
        <HelperText
          visible={true}
          style={styles.helperText}
          type={isError ? 'error' : 'info'}>
          {isError
            ? 'Invalid Promo Code'
            : 'The Promo will be applied to your next Winch'}
        </HelperText>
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
          }}
          numberOfLines={2}>
          {couponDetails
            ? `${couponDetails?.code} promo Code applied`
            : 'Your Promo Code will appear here'}
        </Text>
        <TouchableOpacity
          //   disabled={isLoading || couponCode?.length < 1}
          onPress={
            alreadyAppliedPromocode && alreadyAppliedPromocode === couponCode
              ? async () => {
                  await AsyncStorage.removeItem('inUseCoupon');
                  dispatch(setCouponInUse(null));
                  setCouponCode('');
                  setIsError(false);
                  setAlreadyAppliedPromocode('');
                }
              : onApplyButtonPress
          }
          style={[
            styles.buttonCancel,
            {
              backgroundColor:
                alreadyAppliedPromocode &&
                alreadyAppliedPromocode === couponCode
                  ? '#F25138'
                  : AppColor.hightlightColor,
            },
          ]}>
          <Text style={styles.buttonText}>
            {alreadyAppliedPromocode && alreadyAppliedPromocode === couponCode
              ? `Remove`
              : `Save`}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
};
export default EnterPromoCodeScreen;
