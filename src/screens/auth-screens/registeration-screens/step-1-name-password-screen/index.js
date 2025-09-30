// Libraries
import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  TouchableOpacity,
  Platform,
  Alert,
  Dimensions,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import messaging from '@react-native-firebase/messaging';
import {AccessToken, LoginManager} from 'react-native-fbsdk-next';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CommonActions} from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {Divider} from 'react-native-paper';
import {
  requestMultiple,
  PERMISSIONS,
  RESULTS,
  openSettings,
  request,
} from 'react-native-permissions';
// Constants
import {AppColor} from '../../../../constants/Colors';
import {AppImages} from '../../../../assets/Images';
import styles from './styles';
import RouteNames from '../../../../constants/route-names';
import {BASEURL, ENDPOINTS} from '../../../../config/Config';
// Helpers
import {
  axiosHandleError,
  validatePassword,
} from '../../../../utils/helperFunctions';
// Components
import Button from '../../../../components/button-custom';
import Header from '../../../../components/header-bar';
import {
  CountryPickerInput,
  PasswordInput,
  TextInputWithIcon,
} from '../../../../components/inputs-custom';
import Loader from '../../../../components/loader';

import {
  appleAuth,
  AppleButton,
} from '@invertase/react-native-apple-authentication';
import jwt_decode from 'jwt-decode';
import Geolocation from '@react-native-community/geolocation';
import {
  LocalSignIn,
  LoginUser,
  setUserData,
} from '../../../../redux/actions/userActions';
import {SetLocation} from '../../../../redux/actions/locationAction';
import {
  GetVechiles,
  SelectVechiles,
} from '../../../../redux/actions/vechileActions';
import {connect} from 'react-redux';
const NamePasswordScreen = ({
  navigation,
  GetVechiles,
  SelectVechiles,
  LoginUser,
  SetLocation,
  setUserData,
}) => {
  const [firstName, setFirstName] = useState('');
  const [surName, setSurName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [buttonDisable, setButtonDisable] = useState(true);
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const [callingCode, setCallingCode] = useState('+44');
  const [countryCodeName, setCountryCodeName] = useState('GB');
  const [mobileNumber, setMobileNumber] = useState('');
  const [location, setLocation] = useState({
    latitude: 0,
    longitude: 0,
    string: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [credentialStateForUser, updateCredentialStateForUser] = useState(-1);
  const {height, width} = Dimensions.get('screen');
  const [deviceToken, setDeviceToken] = useState('');
  const onSignupWithFacebookPress = async () => {
    try {
      const result = await LoginManager.logInWithPermissions([
        'public_profile',
        'email',
        'user_friends',
      ]);
      if (result.isCancelled) {
      }
      // Once signed in, get the users AccesToken
      const data = await AccessToken.getCurrentAccessToken();

      if (!data) {
      } else {
        navigation.navigate(RouteNames.getOtpOnlySocialLogin, {
          token: data.accessToken,
          location: location,
          loginMethod: 'facebook',
        });
      }
    } catch (error) {}
    // if (Platform.OS === 'android') {
    //     LoginManager.setLoginBehavior('web_only')
    // }
    // Attempt a login using the Facebook login dialog asking for default permissions.
    // LoginManager.logInWithPermissions(['public_profile', 'email']).then(
    //     login => {
    //         if (login.isCancelled) {
    //         } else {
    //             AccessToken.getCurrentAccessToken().then(data => {
    //                 const accessToken = data.accessToken.toString()
    //                 getInfoFromToken(accessToken)
    //             })
    //         }
    //     },
    //     error => {
    //     },
    // )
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
        console.log(userData, 'ud');
        switch (userData.profile_step) {
          case 1: {
            setIsLoading(false);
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
            setIsLoading(false);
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
            setIsLoading(false);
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
        setIsLoading(false);
        axiosHandleError(
          error,
          'An error occured while getting your profile.\nPlease try again later.',
        );
      });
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
  const onSignupWithGooglePress = async () => {
    try {
      setIsLoading(true);
      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
      // Get the users ID token
      const {idToken} = await GoogleSignin.signIn();
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      // Sign-in the user with the credential
      const {user} = await auth().signInWithCredential(googleCredential);
      const {displayName, email, photoURL} = user;
      setIsLoading(false);
      navigation.navigate(RouteNames.getOtpOnlySocialLogin, {
        token: idToken,
        location: location,
        loginMethod: 'google',
      });
    } catch (error) {
      setIsLoading(false);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // alert('SIGN_IN_CANCELLED')
      } else if (error.code === statusCodes.IN_PROGRESS) {
        alert('IN_PROGRESS');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        alert('PLAY_SERVICES_NOT_AVAILABLE');
      } else {
        alert('some other error happened');
      }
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
        navigation.navigate(RouteNames.getOtpOnlySocialLogin, {
          token: {
            authorization,
            user,
          },
          location: location,
          loginMethod: 'apple',
        });
      } else {
        // no token - failed sign-in?
      }

      if (realUserStatus === appleAuth.UserStatus.LIKELY_REAL) {
        console.log("I'm a real person!");
      }

      console.warn(`Apple Authentication Completed, ${user}, ${email}`);
    } catch (error) {
      console.log(error);
      if (error.code === appleAuth.Error.CANCELED) {
        console.warn('User canceled Apple Sign in.');
        alert('User canceled Apple Sign in.');
      } else {
        // alert("Something Went Wrong Try Again!");
      }
    }
  };
  const onSignInButtonPress = () => {
    navigation.navigate(RouteNames.welcomeScreen);
  };
  const onPasswordIconPress = () => {
    setShowPassword(!showPassword);
  };
  const onConfirmPasswordIconPress = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  const onTermConditionCheckboxPress = () => {
    setAcceptTerms(!acceptTerms);
  };
  const onTermsAndConditionDetailsPress = () => {
    navigation.navigate(RouteNames.termsAndServiceScreen);
  };
  const onCountrySelect = value => {
    setCountryCodeName(value.cca2);
    setCallingCode('+' + value.callingCode);
  };
  const signupButtonEnableCheck = () => {
    if (
      firstName?.trim()?.length >= 1 &&
      surName?.trim()?.length >= 1 &&
      email?.trim()?.length >= 1 &&
      password.length >= 6 &&
      confirmPassword.length >= 6 &&
      acceptTerms == true &&
      mobileNumber?.trim()?.length > 1
    ) {
      setButtonDisable(false);
    } else {
      setButtonDisable(true);
    }
  };
  const onSignUpButtonPress = async () => {
    const deviceToken = await messaging().getToken();
    const deviceId = await AsyncStorage.getItem('device_id');
    console.log('device token for the user is ' + deviceToken);
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (firstName === '') {
      alert('Please enter First Name!');
    } else if (surName === '') {
      alert('Please enter Surname!');
    } else if (mobileNumber === '') {
      alert('Please enter Mobile Number!');
    } else if (email === '' || !email.includes('@')) {
      alert('Please enter valid E-Mail!');
    } else if (reg.test(email.trim()) === false) {
      alert('Invalid email address!');
    } else if (password === '') {
      alert('Please enter Password!');
    } else if (confirmPassword === '') {
      alert('Please enter Confirm Password!');
    } else if (password != confirmPassword) {
      alert("Password don't match");
    } else if (password.length < 6 || validatePassword(password) == false) {
      alert(
        'Password must be at least 6 characters, containing at least one letter and one digit.',
      );
    } else if (acceptTerms == false) {
      alert('Please accept Terms and condition to continue!');
    } else {
      Alert.alert(
        'Confirm',
        `${callingCode} ${mobileNumber}\nIs your phone number above, correct?`,
        [
          {
            text: 'Edit',
          },
          {
            text: 'Yes',
            onPress: async () => {
              setIsLoading(true);
              setButtonDisable(true);
              await AsyncStorage.setItem(
                RouteNames.registerationStep1Screen,
                JSON.stringify({
                  firstName: firstName,
                  surName: surName,
                  callingCode: callingCode,
                  mobileNumber: mobileNumber,
                  countryCodeName: countryCodeName,
                  email: email,
                  location: {
                    lat: location.latitude,
                    long: location.longitude,
                    string: location.string,
                  },
                }),
              );
              axios
                .post(
                  BASEURL + ENDPOINTS.REGISTER_STEP_1,
                  {
                    firstName: firstName,
                    surName: surName,
                    phone: callingCode + mobileNumber,
                    email: email,
                    password: password,
                    device_token: deviceToken,
                    location: {
                      lat: location.latitude,
                      long: location.longitude,
                      string: location.string,
                    },
                    token: await AsyncStorage.getItem('token'),
                  },
                  {
                    headers: {
                      'x-device-id': deviceId,
                    },
                  },
                )
                .then(async response => {
                  await AsyncStorage.setItem('token', response.data.token);
                  if (response.data?.otpStatus?.isVerified == true) {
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
                              phone: callingCode + mobileNumber,
                              fromWelcome: false,
                              loginMethod: 'self',
                            },
                          },
                        ],
                      }),
                    );
                  }
                })
                .catch(error => {
                  setIsLoading(false);
                  setButtonDisable(false);
                  if (error?.response?.status == 401)
                    // User already exists
                    alert(error?.response?.data?.errors[0]?.msg);
                  else if (error?.response?.status == 400)
                    // Validation error
                    alert(error?.response?.data?.errors[0]?.msg);
                  else
                    axiosHandleError(
                      error,
                      'An error occured while signing you up\nPlease try again later',
                    );
                });
            },
          },
        ],
      );

      // const token = await messaging().getToken()
      // navigation.navigate('ContactDetails', {
      //     firstName: firstName,
      //     surName: surName,
      //     email: email,
      //     password: password,
      //     from: '',
      // })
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
  useEffect(async () => {
    checkLocationAccess();
    setDeviceToken(await messaging().getToken());
  }, []);
  useEffect(signupButtonEnableCheck, [
    firstName,
    surName,
    email,
    password,
    confirmPassword,
    acceptTerms,
  ]);
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '758443170170-g5vn61rbe9ori51rp8kr5serfkm897pq.apps.googleusercontent.com',
      offlineAccess: true,
      forceConsentPrompt: true,
    });
    navigation.addListener('focus', async () => {
      const stepData = JSON.parse(
        await AsyncStorage.getItem(RouteNames.registerationStep1Screen),
      );
      if (stepData != null) {
        setFirstName(stepData.firstName);
        setSurName(stepData.surName);
        setCallingCode(stepData.callingCode);
        setMobileNumber(stepData.mobileNumber);
        setCountryCodeName(stepData.countryCodeName);
        setEmail(stepData.email.trim());
        setLocation(stepData.location);
      }
    });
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
      <Loader isLoading={isLoading} top={responsiveHeight(40)} />
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollViewContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always">
        <View style={styles.headerContainer}>
          <Header showBack={true} name={'signup'} />
        </View>
        <View style={styles.headingView}>
          <Text style={styles.getStarted}>Create An Account</Text>
          <View style={styles.socialLoginView}>
            <TouchableOpacity
              style={styles.socialLoginButtonContainer}
              onPress={onSignupWithGooglePress}>
              <Image
                source={AppImages.googleIcon}
                style={styles.socialLoginIcon}
              />
              <Text style={styles.socialLoginText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialLoginButtonContainer}
              onPress={onSignupWithFacebookPress}>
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
        <TextInputWithIcon
          iconType="feather"
          iconName="user"
          placeholder="First Name"
          value={firstName}
          onChangeText={setFirstName}
        />
        <TextInputWithIcon
          iconType="feather"
          iconName="user"
          placeholder="Surname"
          value={surName}
          onChangeText={setSurName}
        />
        <CountryPickerInput
          value={mobileNumber}
          callingCode={callingCode}
          countryNameCode={countryCodeName}
          onChangeText={setMobileNumber}
          onSelect={onCountrySelect}
        />
        <TextInputWithIcon
          iconType="material-community"
          iconName="email"
          placeholder="Email"
          value={email}
          keyboardType="email-address"
          onChangeText={setEmail}
        />
        <PasswordInput
          value={password}
          secureTextEntry={showPassword}
          onShowPasswordIconPress={onPasswordIconPress}
          onChangeText={setPassword}
        />
        <PasswordInput
          value={confirmPassword}
          secureTextEntry={showConfirmPassword}
          placeholder="Confirm Password"
          onShowPasswordIconPress={onConfirmPasswordIconPress}
          onChangeText={setConfirmPassword}
        />
        <View style={styles.acceptView}>
          <TouchableOpacity onPress={onTermConditionCheckboxPress}>
            <Image
              source={acceptTerms ? AppImages.checkBox : AppImages.unCheckBox}
              style={styles.checkboxIcon}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
          <Text style={styles.acceptButton}>{/* I accept the */} </Text>
          <TouchableOpacity onPress={onTermsAndConditionDetailsPress}>
            <Text style={styles.termsOfService}>
              I accept the Terms of Service
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.buttonView}>
          <Button
            disabled={buttonDisable}
            backgroundColor={
              buttonDisable
                ? AppColor.buttonDisableColor
                : AppColor.defaultBackground
            }
            height={responsiveHeight(6)}
            borderRadius={20}
            justifyContent="center"
            borderColor={
              buttonDisable
                ? AppColor.buttonDisableColor
                : AppColor.defaultBackground
            }
            borderWidth={1}
            text="Sign Up"
            textColor={AppColor.white}
            fontSize={RFValue(14)}
            onPress={onSignUpButtonPress}
          />
        </View>
        <View style={styles.signinView}>
          <Text style={styles.acceptButton}>Already have an account?{''}</Text>
          <TouchableOpacity onPress={onSignInButtonPress}>
            <Text style={styles.termsOfService}>Sign In</Text>
          </TouchableOpacity>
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
export default connect(null, actions)(NamePasswordScreen);
