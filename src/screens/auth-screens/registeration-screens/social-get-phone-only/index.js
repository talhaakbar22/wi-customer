// Libraries
import React, {useState, useRef} from 'react';
import {Text, SafeAreaView, Dimensions} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Toast from 'react-native-easy-toast';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import axios from 'axios';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CommonActions} from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';
// Constants
import {AppColor} from '../../../../constants/Colors';
const {height, width} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS} from '../../../../config/Config';
import styles from './styles';
import RouteNames from '../../../../constants/route-names';
// Helpers
import {axiosHandleError} from '../../../../utils/helperFunctions';
// Components
import Button from '../../../../components/button-custom';
import Header from '../../../../components/header-bar';
import {CountryPickerInput} from '../../../../components/inputs-custom';
import Loader from '../../../../components/loader';

const GetSocialPhoneNumberOnly = ({navigation, route}) => {
  const {name, token, loginMethod, location} = route.params;
  const toastRef = useRef();
  const [callingCode, setCallingCode] = useState('+44');
  const [countryCodeName, setCountryCodeName] = useState('GB');
  const [mobileNumber, setMobileNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const onCountrySelect = value => {
    setCountryCodeName(value.cca2);
    setCallingCode('+' + value.callingCode);
  };
  const onSignupPress = async () => {
    const deviceToken = await messaging().getToken();
    setLoading(true);
    if (loginMethod == 'google') {
      axios
        .post(BASEURL + ENDPOINTS.GOOGLE, {
          phone: callingCode + mobileNumber,
          token: token,
          location: {
            lat: location.latitude,
            long: location.longitude,
            string: location.string,
          },
          deviceToken: deviceToken,
        })
        .then(async response => {
          await AsyncStorage.setItem('token', response.data.token);
          setLoading(false);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: RouteNames.registerationStep2Screen,
                  params: {
                    phone: callingCode + mobileNumber,
                    fromWelcome: false,
                    loginMethod: 'google',
                  },
                },
              ],
            }),
          );
        })
        .catch(error => {
          setLoading(false);
          if (error?.response?.status == 400)
            // Validation
            alert(error?.response?.data?.errors[0]?.msg);
          else
            axiosHandleError(
              error,
              'An error occured while signing up\nPlease try again later',
            );
        });
    } else if (loginMethod == 'apple') {
      console.log(token);
      axios
        .post(BASEURL + ENDPOINTS.APPLE, {
          phone: callingCode + mobileNumber,
          authorization: token?.authorization,
          user: token?.user,
          location: {
            lat: location.latitude,
            long: location.longitude,
            string: location.string,
          },
          deviceToken: deviceToken,
        })
        .then(async response => {
          await AsyncStorage.setItem('token', response.data.token);
          setLoading(false);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: RouteNames.registerationStep2Screen,
                  params: {
                    phone: callingCode + mobileNumber,
                    fromWelcome: false,
                    loginMethod: 'apple',
                  },
                },
              ],
            }),
          );
        })
        .catch(error => {
          setLoading(false);
          if (error?.response?.status == 400)
            // Validation
            alert(error?.response?.data?.errors[0]?.msg);
          else
            axiosHandleError(
              error,
              'An error occured while signing up\nPlease try again later',
            );
        });
    } else if (loginMethod == 'facebook') {
      axios
        .post(BASEURL + ENDPOINTS.REGISTER_FACEBOOK, {
          phone: callingCode + mobileNumber,
          accessToken: token,
          location: {
            lat: location.latitude,
            long: location.longitude,
            string: location.string,
          },
          isLogin: false,
          deviceToken: deviceToken,
        })
        .then(async response => {
          await AsyncStorage.setItem('token', response.data.token);
          setLoading(false);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: RouteNames.registerationStep2Screen,
                  params: {
                    phone: callingCode + mobileNumber,
                    fromWelcome: false,
                    loginMethod: 'facebook',
                  },
                },
              ],
            }),
          );
        })
        .catch(error => {
          setLoading(false);
          if (error?.response?.status == 400)
            alert(error?.response?.data?.errors[0]?.msg);
          else
            axiosHandleError(
              error,
              'An error occured while signing up\nPlease try again later',
            );
        });
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <Loader isLoading={loading} top={responsiveHeight(40)} />
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollViewContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always">
        <Header showBack={true} />
        <Text style={styles.forgetPasswordText}>Enter Phone Number</Text>
        <CountryPickerInput
          onSelect={onCountrySelect}
          countryNameCode={countryCodeName}
          callingCode={callingCode}
          value={mobileNumber}
          onChangeText={setMobileNumber}
        />
        <Button
          backgroundColor={
            mobileNumber.length > 6
              ? AppColor.defaultBackground
              : AppColor.buttonDisableColor
          }
          height={height * 0.06}
          borderRadius={20}
          disabled={mobileNumber.length > 6 ? false : true}
          justifyContent="center"
          onPress={onSignupPress}
          borderColor={
            mobileNumber.length > 6
              ? AppColor.defaultBackground
              : AppColor.buttonDisableColor
          }
          borderWidth={1}
          text="Signup"
          textColor="white"
          fontSize={RFValue(14)}
          marginTop={responsiveHeight(2)}
          width={responsiveWidth(90)}
          alignSelf="center"
        />
        <Toast ref={toastRef} />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};
export default GetSocialPhoneNumberOnly;
