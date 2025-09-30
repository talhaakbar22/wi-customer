// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  Platform,
  ScrollView,
  ImageBackground,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import Toast from 'react-native-easy-toast';
import {connect} from 'react-redux';
import axios from 'axios';
import {CommonActions} from '@react-navigation/native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {CodeField, Cursor} from 'react-native-confirmation-code-field';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  getHash,
  startOtpListener,
  removeListener,
} from 'react-native-otp-verify';
import {AppImages} from '../../../../assets/Images';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import {Icon} from 'react-native-elements';

// Constants
import {AppColor} from '../../../../constants/Colors';
const {height, width} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS} from '../../../../config/Config';
import styles from './styles';
import RouteNames from '../../../../constants/route-names';
// Helpers
import {LoginUser, setUserData} from '../../../../redux/actions/userActions';
import {axiosHandleError} from '../../../../utils/helperFunctions';
import {
  GetVechiles,
  SelectVechiles,
} from '../../../../redux/actions/vechileActions';
// Components
import Button from '../../../../components/button-custom';
import Header from '../../../../components/header-bar';
import Loader from '../../../../components/loader';
import {useKeyboard} from '../../../../components/keyboard-height/useKeyboardHeight';
import auth from '@react-native-firebase/auth';

const OtpScreen = ({
  navigation,
  route,
  LoginUser,
  setUserData,
  GetVechiles,
  SelectVechiles,
  clearReduxPersist,
}) => {
  const {phone, fromWelcome, loginMethod, isNewUser} = route.params;
  console.log('isNewUser: ' + isNewUser);
  const toastRef = useRef();
  const [loading, setLoading] = useState(false);
  const [sended, setSended] = useState(false);
  const [otp, setOtp] = useState('');
  const [buttonEnabled, setButtonEnabled] = useState(false);
  const [buttonDisable, setButtonDisable] = useState(true);
  const [phoneNumberToShow] = useState(phone);
  const keyboardHeight = useKeyboard();
  const [confirm, setConfirm] = useState(null);
  const [code, setCode] = useState('');

  const getProfile = async Token => {
    return fetch(BASEURL + ENDPOINTS.GET_PROFILE, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${Token}`,
        'Content-Type': 'application/json',
      },
    })
      .then(response => {
        // console.log('get profile successful', JSON.stringify(response));
        if (response.status === 200) {
          return response.json().then(data => {
            let User = data.user;
            console.log(
              '++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++',
            );
            console.log('user :', User);
            console.log(
              '++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++',
            );

            return User;
          });
        } else {
          return null;
        }
      })
      .catch(async error => {
        if (error?.response?.status == 401) {
          await AsyncStorage.clear();
          setIsLoading(false);
          alert(
            'You login session has expired\nPlease sign in again to continue',
          );
        } else {
          axiosHandleError(
            error,
            'An error occured while getting your profile.\nPlease try again later',
          );
          setIsLoading(false);
          // axiosHandleError(error, 'An error occured while getting your vehicles')
        }
        // axiosHandleError(error, 'An error occured while getting your profile.\nPlease try again later.')
      });
  };
  async function confirmCode() {
    if (!buttonEnabled) {
      return;
    }
    setLoading(true);
    let Token = await AsyncStorage.getItem('token');
    let User = await getProfile(Token);

    // let Token = await AsyncStorage.getItem('token');
    try {
      const response = await confirm.confirm(code);
      console.log('confirmation successful', response);
      console.log('USer: ' + User?.firstName, User?.surName);
      if (isNewUser || User.surName === ' ' || User.firstName === ' ') {
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              {
                name: RouteNames.welcomeScreen,
              },
              {
                name: RouteNames.registerationStep3Screen,
                params: {
                  from: '',
                },
              },
            ],
          }),
        );
      } else {
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              {name: RouteNames.welcomeScreen},
              {
                name: RouteNames.dashboard,
                params: {showVehicleModel: false},
              },
            ],
          }),
        );
      }
    } catch (error) {
      console.log('🚀 ~ onVerifyButtonPress ~ error:', error);
      alert(
        `Invalid OTP\nPlease enter 6-digit Code sent on your mobile number (${phoneNumberToShow})`,
      );
    } finally {
      setLoading(false); // Ensure setLoading is called in both success and error cases
    }
  }

  function onAuthStateChanged(user) {
    if (user) {
      // Some Android devices can automatically process the verification code (OTP) message, and the user would NOT need to enter the code.
      // Actually, if he/she tries to enter it, he/she will get an error message because the code was already used in the background.
      // In this function, make sure you hide the component(s) for entering the code and/or navigate away from this screen.
      // It is also recommended to display a message to the user informing him/her that he/she has successfully logged in.
    }
  }
  const gettingConfirmation = async () => {
    const confirmation = await auth().signInWithPhoneNumber(phone);
    setConfirm(confirmation);
  };
  // console.log('confirm', JSON.stringify(confirm));
  useEffect(() => {
    gettingConfirmation();
  }, []);
  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber;
  }, []);

  const otpValueCheck = () => {
    if (code?.trim()?.length == 6) {
      setButtonEnabled(true);
      // onVerifyButtonPress()
    } else {
      setButtonEnabled(false);
    }
  };

  useEffect(otpValueCheck, [code]);
  // useEffect(sendOtpOnPhoneNumber, [])
  // useEffect(() => {
  //   if (Platform.OS == 'android') {
  //     startOtpListener(message => {
  //       if (message && message != undefined && message != null) {
  //         // extract the otp using regex e.g. the below regex extracts 4 digit otp from message
  //         const otp = /(\d{4})/g.exec(message)[1]
  //         console.log("🚀 ~ useEffect ~ otp:", otp)
  //         setOtp(otp)
  //       }
  //     })
  //   }
  //   return () => {
  //     if (Platform.OS == 'android') {
  //       removeListener()
  //     }
  //   }
  // }, []);
  return (
    <ImageBackground source={AppImages.OTPBg} style={styles.mainContainer}>
      <Loader isLoading={loading} top={responsiveHeight(35)} />
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
        }}
        contentContainerStyle={{
          flexGrow: 1,
        }}>
        <View style={styles.container}>
          <View style={styles.textBody}>
            <TouchableOpacity
              style={styles.hamburgerIconContainer}
              onPress={() => navigation.navigate(RouteNames.welcomeScreen)}>
              <Icon
                type="entypo"
                size={23}
                color="#000"
                name="chevron-thin-left"
              />
            </TouchableOpacity>
            <Text style={styles.information}>Enter the verification code</Text>
            <Text style={styles.appDescriptionText}>
              {`We sent you a 6-digit code to ${phoneNumberToShow}?`}
            </Text>
            <View style={styles.nextTextView}>
              <View style={styles.root}>
                <CodeField
                  // value={otp}
                  value={code}
                  // onChangeText={setOtp}
                  onChangeText={text => setCode(text)}
                  cellCount={6}
                  rootStyle={styles.codeFieldRoot}
                  keyboardType="number-pad"
                  textContentType="oneTimeCode" //ios autofill stuff
                  autoComplete="sms-otp" //android autofill stuff
                  renderCell={({index, symbol, isFocused}) => (
                    <Text
                      key={index}
                      style={[styles.cell, isFocused && styles.focusCell]}>
                      {symbol || (isFocused ? <Cursor /> : null)}
                    </Text>
                  )}
                />
              </View>
            </View>
            <View style={styles.notRecievedView}>
              <Text style={styles.appDescriptionText2}>
                Didn't receive code?{' '}
              </Text>
              <TouchableOpacity onPress={gettingConfirmation}>
                <Text style={styles.resendText}>RESEND CODE</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View />
          <View style={{...styles.buttonView, marginBottom: keyboardHeight}}>
            <Button
              disabled={!buttonEnabled}
              backgroundColor={
                !buttonEnabled
                  ? AppColor.buttonDisableColor
                  : AppColor.defaultBackground
              }
              borderColor={
                !buttonEnabled
                  ? AppColor.buttonDisableColor
                  : AppColor.defaultBackground
              }
              height={responsiveHeight(6)}
              borderRadius={5}
              justifyContent="center"
              // onPress={onVerifyButtonPress}
              onPress={() => confirmCode()}
              text="Continue"
              textColor={AppColor.white}
              fontSize={RFValue(14)}
              width={responsiveWidth(90)}
            />
          </View>
        </View>
      </ScrollView>

      <Toast ref={toastRef} />
    </ImageBackground>
  );
};
const mapStateToProps = state => {
  return {
    fcmToken: state.fcmReducer.fcmToken,
  };
};
const mapDispatchToProps = dispatch => {
  return {
    clearReduxPersist: () =>
      dispatch({
        type: 'LOGOUT',
      }),
    LoginUser,
    setUserData,
    GetVechiles,
    SelectVechiles,
  };
};
// const actions = {
//   LoginUser, setUserData, GetVechiles, SelectVechiles, clearReduxPersist: () => dispatch({ type: 'LOGOUT', })
// }
export default connect(mapStateToProps, mapDispatchToProps)(OtpScreen);
