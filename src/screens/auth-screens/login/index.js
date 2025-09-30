// Libraries
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {connect} from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import {
  requestMultiple,
  PERMISSIONS,
  RESULTS,
  openSettings,
  request,
} from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import {CommonActions} from '@react-navigation/native';
import axios from 'axios';
import {Divider} from 'react-native-paper';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import auth from '@react-native-firebase/auth';
import {LoginManager, AccessToken} from 'react-native-fbsdk-next';
// Constants
import {AppColor} from '../../../constants/Colors';
import {BASEURL, ENDPOINTS} from '../../../config/Config';
import {AppImages} from '../../../assets/Images';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
const LocationPermission =
  Platform.OS == 'ios'
    ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
    : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
// Helpers
import {
  LocalSignIn,
  LoginUser,
  setUserData,
} from '../../../redux/actions/userActions';
import {SetLocation} from '../../../redux/actions/locationAction';
import {
  GetVechiles,
  SelectVechiles,
} from '../../../redux/actions/vechileActions';
import {axiosHandleError} from '../../../utils/helperFunctions';
// Components
import Button from '../../../components/button-custom';
import Header from '../../../components/header-bar';
import Loader from '../../../components/loader';
import {
  CountryPickerInput,
  PasswordInput,
} from '../../../components/inputs-custom';

import {
  appleAuth,
  AppleButton,
} from '@invertase/react-native-apple-authentication';
import jwt_decode from 'jwt-decode';

const LoginScreen = ({
  navigation,
  GetVechiles,
  SelectVechiles,
  LoginUser,
  SetLocation,
  setUserData,
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [loading, setLoading] = useState('');
  const [buttonEnabled, setButtonEnabled] = useState(false);
  const [callingCode, setCallingCode] = useState('+44');
  const [showCountryPickerModal, setShowCountryPickerModal] = useState('');
  const [countryNameCode, setCountryNameCode] = useState('GB');
  // const [deviceToken, setDeviceToken] = useState('');
  const [credentialStateForUser, updateCredentialStateForUser] = useState(-1);
  const {height, width} = Dimensions.get('screen');

  const onLoginWithFacebookPress = async () => {
    const deviceToken = await messaging().getToken();
    let status = await request(LocationPermission);
    if (status == RESULTS.GRANTED) {
      try {
        setLoading(true);
        const result = await LoginManager.logInWithPermissions([
          'public_profile',
          'email',
          'user_friends',
        ]);
        if (result.isCancelled) {
          setLoading(false);
        }
        // Once signed in, get the users AccesToken
        const data = await AccessToken.getCurrentAccessToken();

        if (!data) {
          setLoading(false);
        } else {
          axios
            .post(BASEURL + ENDPOINTS.REGISTER_FACEBOOK, {
              phone: callingCode + phoneNumber,
              accessToken: data.accessToken,
              isLogin: true,
              deviceToken: deviceToken,
            })
            .then(async response => {
              LoginUser(
                response.data.token,
                response.data?.otpStatus?.isVerified,
              );
              await AsyncStorage.setItem('token', response.data.token);
              getProfile(response.data.token);
            })
            .catch(error => {
              setLoading(false);
              // if (error?.response?.status == 400)
              //   alert(error?.response?.data?.errors[0]?.msg)
              // else
              if (error?.response?.status == 404)
                alert(error?.response?.data?.errors[0]?.msg);
              else
                axiosHandleError(
                  error,
                  'An error occured while signing up\nPlease try again later',
                );
            });
        }
      } catch (error) {
        setLoading(false);
        alert(error);
      }
    } else {
      Alert.alert(
        'Error',
        'Location access is necessary for Winchit to function. Please go to settings and allow location access.',
        [
          {
            text: 'Ok',
            onPress: () => openSettings(),
          },
        ],
      );
    }
  };
  const getUserVehicles = async Token => {
    const url = `${BASEURL}${ENDPOINTS.GET_VEHICLES}`;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then(response => {
        if (response.data.vehicle) {
          let temp = [];
          response.data.vehicle.forEach(element => {
            temp.push({
              vehicleId: element._id,
              make_model: element.make,
              registration_no: element.registration,
            });
          });
          GetVechiles(temp);
          SelectVechiles(temp[0]);
        }
      })
      .catch(error => {
        axiosHandleError(
          error,
          'An error occured while logging in\nPlease try again later',
        );
      });
  };
  const getProfile = async Token => {
    const url = BASEURL + ENDPOINTS.GET_PROFILE;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then(async response => {
        const userData = response.data.user;
        switch (userData.profile_step) {
          case 1: {
            setLoading(false);
            if (userData.method == 'google') {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    {
                      name: RouteNames.registerationStep2Screen,
                      params: {
                        phone: userData.phone,
                        fromWelcome: true,
                        loginMethod: 'google',
                      },
                    },
                  ],
                }),
              );
            } else if (userData.method == 'apple') {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    {
                      name: RouteNames.registerationStep3Screen,
                      params: {
                        phone: userData.phone,
                        fromWelcome: true,
                        loginMethod: 'apple',
                      },
                    },
                  ],
                }),
              );
            } else if (userData.method == 'facebook') {
            } else {
              navigation.dispatch(
                CommonActions.reset({
                  index: 1,
                  routes: [
                    {
                      name: RouteNames.registerationStep1Screen,
                    },
                    {
                      name: RouteNames.registerationStep2Screen,
                      params: {
                        phone: userData.phone,
                        fromWelcome: true,
                        loginMethod: 'self',
                      },
                    },
                  ],
                }),
              );
            }
            break;
          }
          case 2: {
            setLoading(false);
            if (userData.method == 'google') {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    {
                      name: RouteNames.registerationStep3Screen,
                      params: {
                        from: '',
                      },
                    },
                  ],
                }),
              );
            } else if (userData.method == 'facebook') {
            } else {
              navigation.dispatch(
                CommonActions.reset({
                  index: 1,
                  routes: [
                    {
                      name: RouteNames.registerationStep1Screen,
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
            }
            break;
          }
          case 3: {
            getUserVehicles(Token);
            LocalSignIn(Token, true);
            setUserData(userData);
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: RouteNames.dashboard,
                  },
                ],
              }),
            );
            break;
          }
          default: {
            setLoading(false);
            alert(
              'An error occured while getting your profile\nPlease try again later',
            );
            break;
          }
        }
        // switch (userData.profile_step) {
        //   case 1: {
        //     setLoading(false)
        //     navigation.dispatch(CommonActions.reset({
        //       index: 1,
        //       routes: [
        //         {
        //           name: RouteNames.registerationStep1Screen,
        //         },
        //         {
        //           name: RouteNames.registerationStep2Screen,
        //           params: {
        //             phone: userData.phone,
        //             fromWelcome: true,
        //           }
        //         }
        //       ]
        //     }))
        //     break
        //   }
        //   case 2: {
        //     setLoading(false)
        //     navigation.dispatch(CommonActions.reset({
        //       index: 1,
        //       routes: [
        //         {
        //           name: RouteNames.registerationStep1Screen,
        //         },
        //         {
        //           name: RouteNames.registerationStep3Screen,
        //           params: {
        //             from: '',
        //           }
        //         }
        //       ]
        //     }))
        //     break
        //   }
        //   case 3: {
        //     getUserVehicles(Token)
        //     LocalSignIn(Token, true)
        //     setUserData(userData)
        //     setTimeout(() => {
        //       setLoading(false)
        //       navigation.dispatch(CommonActions.reset({
        //         index: 0,
        //         routes: [{
        //           name: RouteNames.dashboard,
        //         }]
        //       }))
        //     }, 1000);
        //     break
        //   }
        //   default: {
        //     setLoading(false)
        //     alert('Unable to login\nPlease contact Winchit Front Desk')
        //     break
        //   }
        // }
        // if (response.status == 200) {

        // } else {
        //     setLoading(false)
        //     navigation.navigate(RouteNames.registerationStep2Screen, {
        //         phone: callingCode + phoneNumber,
        //         fromWelcome: false,
        //     })
        // }
      })
      .catch(error => {
        setLoading(false);
        axiosHandleError(
          error,
          'An error occured while getting your profile.\nPlease try again later.',
        );
      });
  };
  const onLoginButtonPress = async () => {
    const deviceToken = await messaging().getToken();
    let status = await request(LocationPermission);
    if (status == RESULTS.GRANTED) {
      if (phoneNumber === '') {
        alert('Please enter your phone number');
      } else if (password?.trim() === '') {
        alert('Please enter your password');
      } else {
        setLoading(true);
        const url = BASEURL + ENDPOINTS.LOGIN;
        axios
          .post(url, {
            phone: callingCode + phoneNumber,
            password: password,
            device_token: deviceToken,
          })
          .then(async response => {
            if (response.status == 200) {
              getUserVehicles(response.data.token);
              LoginUser(response.data.token, response.data.verified);
              await AsyncStorage.setItem('token', `${response.data.token}`);

              await AsyncStorage.setItem('verify', `${response.data.verified}`);
              if (response.data.verified) {
                getProfile(response.data.token);
              } else {
                setLoading(false);
                navigation.navigate(RouteNames.registerationStep2Screen, {
                  phone: callingCode + phoneNumber,
                  fromWelcome: false,
                });
              }
            } else {
              setLoading(false);
              alert(response.data.errors[0].msg);
            }
          })
          .catch(error => {
            setLoading(false);
            if (error?.response?.status == 400)
              alert(error?.response?.data?.errors[0]?.msg);
            // alert('No user exist with this mobile number')
            else
              axiosHandleError(
                error,
                'An error occured while signing in\nTry again later',
              );
          });
      }
    } else {
      Alert.alert(
        'Error',
        'Location access is necessary for Winchit to function. Please go to settings and allow location access.',
        [
          {
            text: 'Ok',
            onPress: () => openSettings(),
          },
        ],
      );
    }
  };
  console.log('deviceToken: ' + deviceToken);
  const onLoginWithGooglePress = async () => {
    const deviceToken = await messaging().getToken();
    let status = await request(LocationPermission);
    if (status == RESULTS.GRANTED) {
      try {
        setLoading(true);
        // Check if your device supports Google Play
        await GoogleSignin.hasPlayServices({
          showPlayServicesUpdateDialog: true,
        });
        // Get the users ID token
        const {idToken} = await GoogleSignin.signIn();
        // Create a Google credential with the token
        const googleCredential = auth.GoogleAuthProvider.credential(idToken);
        // Sign-in the user with the credential
        const {user} = await auth().signInWithCredential(googleCredential);
        axios
          .post(BASEURL + ENDPOINTS.GOOGLE, {
            phone: callingCode + phoneNumber,
            token: idToken,
            isLogin: true,
            deviceToken: deviceToken,
          })
          .then(async response => {
            LoginUser(
              response.data.token,
              response.data?.otpStatus?.isVerified,
            );
            await AsyncStorage.setItem('token', response.data.token);
            getProfile(response.data.token);
          })
          .catch(error => {
            setLoading(false);
            if (error?.response?.status == 404)
              alert(error?.response?.data?.errors[0]?.msg);
            else
              axiosHandleError(
                error,
                'An error occured while signing up\nPlease try again later',
              );
          });
      } catch (error) {
        setLoading(false);
        if (error.code === statusCodes.SIGN_IN_CANCELLED) {
          alert('SIGN_IN_CANCELLED');
        } else if (error.code === statusCodes.IN_PROGRESS) {
          alert('IN_PROGRESS');
        } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
          alert('PLAY_SERVICES_NOT_AVAILABLE');
        } else {
          alert('some other error happened');
        }
      }
    } else {
      Alert.alert(
        'Error',
        'Location access is necessary for Winchit to function. Please go to settings and allow location access.',
        [
          {
            text: 'Ok',
            onPress: () => openSettings(),
          },
        ],
      );
    }
  };

  const fetchAndUpdateCredentialState = async updateCredentialStateForUser => {
    if (user === null) {
      updateCredentialStateForUser('N/A');
    } else {
      const credentialState = await appleAuth.getCredentialStateForUser(user);
      if (credentialState === appleAuth.State.AUTHORIZED) {
        updateCredentialStateForUser('AUTHORIZED');
      } else {
        updateCredentialStateForUser(credentialState);
      }
    }
  };

  /**
   * Starts the Sign In flow.
   */
  const onAppleButtonPress = async updateCredentialStateForUser => {
    console.warn('Beginning Apple Authentication');
    const deviceToken = await messaging().getToken();
    // start a login request
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      console.log('appleAuthRequestResponse', appleAuthRequestResponse);

      const {
        authorizationCode,
        user: newUser,
        email,
        nonce,
        fullName,
        identityToken,
        realUserStatus /* etc */,
      } = appleAuthRequestResponse;

      console.log(newUser);

      fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(error =>
        updateCredentialStateForUser(`Error: ${error.code}`),
      );

      if (identityToken) {
        // e.g. sign in with Firebase Auth using `nonce` & `identityToken`
        console.log(newUser);
        const user = {
          name: {
            firstName: fullName?.givenName,
            lastName: fullName?.familyName,
          },
        };
        const {nonce, aud} = await jwt_decode(identityToken);
        const authorization = {
          id_token: identityToken,
          nonce: nonce,
          aud: aud,
          isMobile: true,
        };
        console.log(user, authorization);
        let status = await request(LocationPermission);
        if (status == RESULTS.GRANTED) {
          try {
            setLoading(true);

            axios
              .post(BASEURL + ENDPOINTS.APPLE, {
                phone: callingCode + phoneNumber,
                authorization,
                user,
                isLogin: true,
                deviceToken: deviceToken,
              })
              .then(async response => {
                LoginUser(
                  response.data.token,
                  response.data?.otpStatus?.isVerified,
                );
                await AsyncStorage.setItem('token', response.data.token);
                getProfile(response.data.token);
              })
              .catch(error => {
                setLoading(false);
                if (error?.response?.status == 404)
                  alert(error?.response?.data?.errors[0]?.msg);
                else
                  axiosHandleError(
                    error,
                    'An error occured while signing up\nPlease try again later',
                  );
              });
          } catch (error) {
            setLoading(false);
            if (error.code === statusCodes.SIGN_IN_CANCELLED) {
              alert('SIGN_IN_CANCELLED');
            } else if (error.code === statusCodes.IN_PROGRESS) {
              alert('IN_PROGRESS');
            } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
              alert('PLAY_SERVICES_NOT_AVAILABLE');
            } else {
              alert('some other error happened');
            }
          }
        } else {
          Alert.alert(
            'Error',
            'Location access is necessary for Winchit to function. Please go to settings and allow location access.',
            [
              {
                text: 'Ok',
                onPress: () => openSettings(),
              },
            ],
          );
        }
      } else {
        // no token - failed sign-in?
      }

      if (realUserStatus === appleAuth.UserStatus.LIKELY_REAL) {
        console.log("I'm a real person!");
      }

      console.warn(`Apple Authentication Completed, ${user}, ${email}`);
    } catch (error) {
      if (error.code === appleAuth.Error.CANCELED) {
        console.warn('User canceled Apple Sign in.');
        alert('User canceled Apple Sign in.');
      } else {
        // alert("Something Went Wrong Try Again!");
      }
    }
  };

  const onShowPasswordIconPress = () => {
    setShowPassword(!showPassword);
  };
  const onPasswordTextChange = text => {
    setPassword(text);
  };
  const onCountrySelect = value => {
    setCountryNameCode(value.cca2);
    setCallingCode('+' + value.callingCode);
  };
  const loginButtonEnableCheck = () => {
    if (phoneNumber >= 6 && password.length >= 6) {
      setButtonEnabled(true);
    } else {
      setButtonEnabled(false);
    }
  };
  const onForgotButtonPress = () => {
    navigation.navigate(RouteNames.forgotPassword);
  };
  const onSignUpButtonPress = async () => {
    let status = await request(LocationPermission);
    if (status == RESULTS.GRANTED)
      navigation.navigate(RouteNames.registerationStep1Screen);
    else {
      Alert.alert(
        'Error',
        'Location access is necessary for Winchit to function. Please go to settings and allow location access.',
        [
          {
            text: 'Ok',
            onPress: () => openSettings(),
          },
        ],
      );
    }
  };
  const checkLocationAccess = () => {
    if (Platform.OS == 'android') {
      requestMultiple([PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION]).then(
        statuses => {
          if (
            statuses[PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION] ===
            RESULTS.GRANTED
          ) {
            Geolocation.getCurrentPosition(pos => {
              SetLocation(pos.coords);
            });
          } else {
            Alert.alert(
              'Error',
              'Location access is necessary for Winchit to function. Please go to settings and allow location access.',
              [
                {
                  text: 'Ok',
                  onPress: () => openSettings(),
                },
              ],
            );
          }
        },
      );
    } else {
      requestMultiple([PERMISSIONS.IOS.LOCATION_WHEN_IN_USE]).then(statuses => {
        if (
          statuses[PERMISSIONS.IOS.LOCATION_ALWAYS] === RESULTS.GRANTED ||
          statuses[PERMISSIONS.IOS.LOCATION_WHEN_IN_USE] === RESULTS.GRANTED
        ) {
          Geolocation.getCurrentPosition(pos => {
            SetLocation(pos.coords);
          });
        } else {
          Alert.alert(
            'Error',
            'Location access is necessary for Winchit to function. Please go to settings and allow location access.',
            [
              {
                text: 'Ok',
                onPress: () => openSettings(),
              },
            ],
          );
        }
      });
    }
  };
  useEffect(loginButtonEnableCheck, [phoneNumber, password, showPassword]);
  useEffect(async () => {
    GoogleSignin.configure({
      webClientId:
        '758443170170-g5vn61rbe9ori51rp8kr5serfkm897pq.apps.googleusercontent.com',
      offlineAccess: true,
      forceConsentPrompt: true,
    });
    checkLocationAccess();
    // setDeviceToken(await messaging().getToken());
    console.log(
      'tokeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeen',
      deviceToken,
    );
  }, []);

  useEffect(() => {
    if (!appleAuth.isSupported) return;

    fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(error =>
      updateCredentialStateForUser(`Error: ${error.code}`),
    );
  }, []);

  useEffect(() => {
    if (!appleAuth.isSupported) return;

    return appleAuth.onCredentialRevoked(async () => {
      console.warn('Credential Revoked');
      fetchAndUpdateCredentialState(updateCredentialStateForUser).catch(error =>
        updateCredentialStateForUser(`Error: ${error.code}`),
      );
    });
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Loader isLoading={loading} top={responsiveHeight(40)} />
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollViewContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always">
        <View style={styles.headerContainer}>
          <Header />
        </View>
        <View style={styles.androidMargin}>
          <Text style={styles.headerText}>Log in to continue</Text>
          <View style={styles.socialLoginView}>
            <TouchableOpacity
              style={styles.socialLoginButtonContainer}
              onPress={onLoginWithGooglePress}>
              <Image
                source={AppImages.googleIcon}
                style={styles.socialLoginIcon}
              />
              <Text style={styles.socialLoginText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialLoginButtonContainer}
              onPress={onLoginWithFacebookPress}>
              <Image
                source={AppImages.facebookIcon}
                style={styles.socialLoginIcon}
              />
              <Text style={styles.socialLoginText}>Facebook</Text>
            </TouchableOpacity>
            {Platform.OS == 'ios' && (
              <TouchableOpacity
                style={styles.socialLoginButtonContainer}
                onPress={() =>
                  onAppleButtonPress(updateCredentialStateForUser)
                }>
                <Image
                  source={AppImages.appleIcon}
                  style={styles.socialLoginIcon}
                />
                <Text style={styles.socialLoginText}>Apple</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.dividerMainContainer}>
            <View>
              <Divider style={styles.divider} />
              <Divider style={styles.divider} />
            </View>
            <Text style={styles.dividerText}>Or Continue With</Text>
            <View>
              <Divider style={styles.divider} />
              <Divider style={styles.divider} />
            </View>
          </View>
          <CountryPickerInput
            countryNameCode={countryNameCode}
            callingCode={callingCode}
            onSelect={onCountrySelect}
            onChangeText={setPhoneNumber}
          />
          <PasswordInput
            value={password}
            secureTextEntry={showPassword}
            onShowPasswordIconPress={onShowPasswordIconPress}
            onChangeText={onPasswordTextChange}
          />
          <View style={styles.forgotView}>
            <TouchableOpacity onPress={onForgotButtonPress}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>
          <Button
            backgroundColor={
              buttonEnabled
                ? AppColor.defaultBackground
                : AppColor.buttonDisableColor
            }
            borderColor={
              buttonEnabled
                ? AppColor.defaultBackground
                : AppColor.buttonDisableColor
            }
            height={responsiveHeight(6)}
            borderRadius={20}
            justifyContent="center"
            alignSelf={'center'}
            onPress={onLoginButtonPress}
            borderWidth={1}
            marginTop={responsiveHeight(2)}
            marginBottom={responsiveHeight(2)}
            text="Login"
            textColor={AppColor.white}
            fontSize={RFValue(14)}
            width={responsiveWidth(90)}
            disabled={!buttonEnabled}
          />
          <View style={styles.createAccView}>
            <Text style={{color: '#000'}}>Create a new account? </Text>
            <TouchableOpacity onPress={onSignUpButtonPress}>
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};
const actions = {
  LoginUser,
  SetLocation,
  setUserData,
  GetVechiles,
  SelectVechiles,
};
export default connect(null, actions)(LoginScreen);
