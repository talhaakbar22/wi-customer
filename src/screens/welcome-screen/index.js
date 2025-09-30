// Libraries
import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  Dimensions,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Image,
  Platform,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import {
  check,
  PERMISSIONS,
  request,
  RESULTS,
  openSettings,
  requestMultiple,
} from 'react-native-permissions';
import {connect} from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import Geolocation from '@react-native-community/geolocation';
import {CommonActions} from '@react-navigation/native';
import axios from 'axios';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
// Constants
import {AppColor} from './../../constants/Colors';
import {countryDialCodes} from './../../constants/countries-dialcodes';

const {height} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS, GOOGLE_MAPS_APIKEY} from '../../config/Config';
import screen_routes from '../../config/screen_routes';
const LocationPermission =
  Platform.OS == 'ios'
    ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
    : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
import styles from './styles';
import RouteNames from '../../constants/route-names';
import {AppImages} from '../../assets/Images';
// Helpers
import {LocalSignIn, setUserData} from '../../redux/actions/userActions';
import {GetFcmToken} from '../../redux/actions/fcmActions';
import {GetVechiles, SelectVechiles} from '../../redux/actions/vechileActions';
import {SetLocation} from '../../redux/actions/locationAction';
import {axiosHandleError} from '../../utils/helperFunctions';
// Components
import Button from './../../components/button-custom';
import Loader from './../../components/loader';
import {CountryPickerInput} from './../../components/inputs-custom';
import analytics from '@react-native-firebase/analytics';
import {useKeyboard} from './../../components/keyboard-height/useKeyboardHeight';
// import remoteConfig from '@react-native-firebase/remote-config';
const WelcomeScreen = ({
  navigation,
  LocalSignIn,
  GetFcmToken,
  GetVechiles,
  SelectVechiles,
  setUserData,
  SetLocation,
}) => {
  // const [bgcolor, setBgColor] = useState('white');

  // async function fetchRemoteConfig() {
  //   await remoteConfig().setConfigSettings({
  //     minimumFetchIntervalMillis: 3600000,
  //   });

  //   await remoteConfig().setDefaults({
  //     example_param: 'default value',
  //   });

  //   const fetchedRemotely = await remoteConfig().fetchAndActivate();
  //   if (fetchedRemotely) {
  //     console.log('Configs were retrieved from the backend and activated.');
  //   } else {
  //     console.log(
  //       'No configs were fetched from the backend, and the local configs were already activated.',
  //     );
  //   }

  //   const newBgColorTensting = remoteConfig().getValue('changeBgColor');

  //   console.log(
  //     'changeBgColor:::::::::::::::::::::: ',
  //     newBgColorTensting.asString(),
  //   );
  //   setBgColor(newBgColorTensting.asString());
  // }
  // useEffect(() => {
  //   fetchRemoteConfig();
  // });
  // console.log('bg color is now:::::::::::::::::::::::::::::::::', bgcolor);
  const [isLoading, setIsLoading] = useState(true);
  const toastRef = useRef();
  const [callingCode, setCallingCode] = useState('+44');
  const [countryCodeName, setCountryCodeName] = useState('GB');
  const [mobileNumber, setMobileNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [buttonDisable, setButtonDisable] = useState(true);
  const [location, setLocation] = useState({
    latitude: 0,
    longitude: 0,
    string: '',
  });

  const [deviceToken, setDeviceToken] = useState('');
  const keyboardHeight = useKeyboard();

  const onCountrySelect = value => {
    setCountryCodeName(value.cca2);
    setCallingCode('+' + value.callingCode);
  };
  const getLocationPermissions = async () => {
    let status = await request(LocationPermission);
    // if (status != RESULTS.GRANTED) {
    //     status = await request(LocationPermission);
    // }
    await request(
      Platform.select({android: PERMISSIONS.ANDROID.POST_NOTIFICATIONS}),
    );
    if (status != RESULTS.GRANTED) {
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
    } else {
      Geolocation.getCurrentPosition(pos => {
        SetLocation(pos.coords);
      });
    }
  };
  const getUserVehicles = async Token => {
    const url = BASEURL + ENDPOINTS.GET_VEHICLES;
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
      });
  };
  const findRelocationScreen = async Token => {
    let relocation_step = await AsyncStorage.getItem(
      screen_routes.relocation_request,
    );
    let relocation_request_object = await AsyncStorage.getItem(
      screen_routes.relocation_request_object,
    );
    let id = await AsyncStorage.getItem(
      screen_routes.relocation_request_object_id,
    );
    if (relocation_step === '1') {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: RouteNames.breakdownCreateRequestScreen,
              params: {
                id: id,
                obj: JSON.parse(relocation_request_object),
              },
            },
          ],
        }),
      );
    } else if (relocation_step == '2') {
      let obj_2 = JSON.parse(relocation_request_object);
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: RouteNames.breakdownNavigationScreen,
              params: {
                quote: obj_2.quote,
                item: obj_2.item,
              },
            },
          ],
        }),
      );
    } else if (relocation_step == '3') {
      let obj_2 = JSON.parse(relocation_request_object);
      const url = BASEURL + ENDPOINTS.GET_USER + obj_2.quote.quote.driverId;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${Token}`,
          },
        })
        .then(response => {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [
                {
                  name: RouteNames.rateDriverScreen,
                  params: {
                    quote: obj_2.quote,
                    driver: response.data,
                    requestId: obj_2.requestId,
                    customerId: obj_2.customerId,
                    parentNode: '/reviews',
                  },
                },
              ],
            }),
          );
        });

      // navigation.dispatch(CommonActions.reset({
      //     index: 0,
      //     routes: [
      //         {
      //             name: RouteNames.rateDriverScreen,
      //             params: {
      //                 quote: obj_2.quote,
      //                 driver: obj_2.driver,
      //                 requestId: obj_2.requestId,
      //                 customerId: obj_2.customerId,
      //                 parentNode: "/reviews",
      //             }
      //         }
      //     ]
      // }))
    } else {
      let relocation_now_step = await AsyncStorage.getItem(
        screen_routes.relocation_now_request,
      );
      let relocation_now_id = await AsyncStorage.getItem(
        screen_routes.relocation_now_object,
      );
      if (relocation_now_step == '1') {
        const obj = JSON.parse(relocation_now_id);
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: RouteNames.relocationGetQuotesScreen,
                params: {
                  request: obj.request,
                  mongoDbId: obj.mongoDbId,
                },
              },
            ],
          }),
        );
      } else if (relocation_now_step == '2') {
        let obj = JSON.parse(relocation_now_id);
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: RouteNames.relocateNowNavigationScreen,
                params: {
                  quote: obj.quote,
                  item: obj.item,
                  driver: obj.driver,
                },
              },
            ],
          }),
        );
      } else {
        const otp = await AsyncStorage.getItem('otp');
        if (otp == '1') {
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
        }
      }
    }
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
        getUserVehicles(Token);
        LocalSignIn(Token, true);
        setUserData(userData);
        findRelocationScreen(Token);
        setIsLoading(false);
        // switch (userData.profile_step) {
        //     case 1: {
        //         setIsLoading(false)
        //         if (userData.method == 'google' || userData.method == 'facebook') {
        //             navigation.dispatch(CommonActions.reset({
        //                 index: 0,
        //                 routes: [
        //                     {
        //                         name: RouteNames.registerationStep2Screen,
        //                         params: {
        //                             phone: userData.phone,
        //                             fromWelcome: true,
        //                             loginMethod: userData.method,
        //                         }
        //                     }
        //                 ]
        //             }))
        //         }
        //         // else if (userData.method == 'facebook') {

        //         // }
        //         else {
        //             navigation.dispatch(CommonActions.reset({
        //                 index: 1,
        //                 routes: [
        //                     {
        //                         name: RouteNames.registerationStep1Screen,
        //                     },
        //                     {
        //                         name: RouteNames.registerationStep2Screen,
        //                         params: {
        //                             phone: userData.phone,
        //                             fromWelcome: true,
        //                             loginMethod: 'self'
        //                         }
        //                     }
        //                 ]
        //             }))
        //         }
        //         break
        //     }
        //     case 2: {
        //         setIsLoading(false)
        //         if (userData.method == 'google' || userData.method == 'facebook') {
        //             navigation.dispatch(CommonActions.reset({
        //                 index: 0,
        //                 routes: [
        //                     {
        //                         name: RouteNames.registerationStep3Screen,
        //                         params: {
        //                             from: '',
        //                         }
        //                     }
        //                 ]
        //             }))
        //         } else {
        //             navigation.dispatch(CommonActions.reset({
        //                 index: 1,
        //                 routes: [
        //                     {
        //                         name: RouteNames.registerationStep1Screen,
        //                     },
        //                     {
        //                         name: RouteNames.registerationStep3Screen,
        //                         params: {
        //                             from: '',
        //                         }
        //                     }
        //                 ]
        //             }))
        //         }
        //         break
        //     }
        //     case 3: {
        //         getUserVehicles(Token)
        //         LocalSignIn(Token, true)
        //         setUserData(userData)
        //         findRelocationScreen(Token)
        //         break
        //     }
        //     default: {
        //         setIsLoading(false)
        //         break
        //     }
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
  const getAsyncStorageData = async () => {
    const Token = await AsyncStorage.getItem('token');
    GetFcmToken(await messaging().getToken());
    if (Token == null) {
      setIsLoading(false);
    } else {
      getProfile(Token);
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
  const signupButtonEnableCheck = () => {
    if (mobileNumber?.trim()?.length > 1) {
      setButtonDisable(false);
    } else {
      setButtonDisable(true);
    }
  };

  const getUserCountryCode = () => {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        async position => {
          const {latitude, longitude} = position.coords;
          try {
            const response = await axios.get(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_APIKEY}`,
            );
            const addressComponents =
              response.data.results[0].address_components;
            const countryCodeObj = addressComponents.find(component =>
              component.types.includes('country'),
            );
            const countryCode = countryCodeObj.short_name;
            const countryEntry = countryDialCodes.find(
              country => country.code == countryCode,
            );
            if (countryEntry) {
              resolve({dial_code: countryEntry.dial_code, code: countryCode});
            } else {
              resolve({dial_code: '+44'.dial_code, code: 'GB'});
            }
          } catch (error) {
            reject(error);
          }
        },
        error => {
          reject(error);
        },
      );
    });
  };

  const fetchCountryCode = async () => {
    try {
      const {code, dial_code} = await getUserCountryCode();
      console.log(code, dial_code);
      setCountryCodeName(code);
      setCallingCode(dial_code);
    } catch (error) {
      console.error('Error getting country code:', error);
    }
  };
  useEffect(signupButtonEnableCheck, [mobileNumber]);
  useEffect(() => {
    navigation.addListener('focus', fetchCountryCode);
  }, []);
  useEffect(() => {
    getLocationPermissions();
    getAsyncStorageData();
  }, []);
  useEffect(async () => {
    checkLocationAccess();
    setDeviceToken(await messaging().getToken());
  }, []);

  const onSignUpButtonPress = async () => {
    if (mobileNumber === '') {
      alert('Please enter Mobile Number!');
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
                  callingCode: callingCode,
                  mobileNumber: mobileNumber,
                  countryCodeName: countryCodeName,
                  location: {
                    lat: location.latitude,
                    long: location.longitude,
                    string: location.string,
                  },
                }),
              );
              console.log({
                phone: callingCode + mobileNumber,
                device_token: await messaging().getToken(),
                location: {
                  lat: location.latitude,
                  long: location.longitude,
                  string: location.string,
                },
                token: await AsyncStorage.getItem('token'),
              });
              axios
                .post(BASEURL + ENDPOINTS.REGISTER_STEP_1, {
                  firstName: ' ',
                  surName: ' ',
                  phone: callingCode + mobileNumber,
                  device_token: await messaging().getToken(),
                  location: {
                    lat: location.latitude,
                    long: location.longitude,
                    string: location.string,
                  },
                  // token: await AsyncStorage.getItem('token'),
                })
                .then(async response => {
                  console.log('🚀 ~ onPress: ~ response.data:', response.data);
                  await analytics().logEvent('login_btn');
                  await AsyncStorage.setItem('token', response.data.token);

                  navigation.dispatch(
                    CommonActions.reset({
                      index: 1,
                      routes: [
                        {
                          name: RouteNames.welcomeScreen,
                        },
                        {
                          name: RouteNames.registerationStep2Screen,
                          params: {
                            phone: callingCode + mobileNumber,
                            fromWelcome: false,
                            loginMethod: 'self',
                            isNewUser: response.data?.isNewUser,
                          },
                        },
                      ],
                    }),
                  );
                })
                .catch(error => {
                  console.log('🚀 ~ onPress: ~ error:', error);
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
    }
  };

  return (
    <ImageBackground
      source={AppImages.phoneNumberBg}
      style={styles.mainContainer}>
      <Loader isLoading={isLoading} top={responsiveHeight(35)} />
      <View style={styles.container}>
        <View style={styles.textBody}>
          <Text style={styles.information}>What’s your phone number?</Text>
          <Text style={styles.appDescriptionText}>
            We'll send you a code to verify it
          </Text>
          <CountryPickerInput
            onSelect={onCountrySelect}
            countryNameCode={countryCodeName}
            callingCode={callingCode}
            value={mobileNumber}
            onChangeText={setMobileNumber}
          />
        </View>
        <View></View>
        <View style={{...styles.buttonView, marginBottom: keyboardHeight}}>
          <Button
            disabled={buttonDisable}
            backgroundColor={
              buttonDisable
                ? AppColor.buttonDisableColor
                : AppColor.defaultBackground
            }
            borderColor={
              buttonDisable
                ? AppColor.buttonDisableColor
                : AppColor.defaultBackground
            }
            height={responsiveHeight(6)}
            borderRadius={5}
            justifyContent="center"
            onPress={onSignUpButtonPress}
            // onPress={() => navigation.navigate(RouteNames.dashboard,{
            //     phone: "+923043757526",
            //     fromWelcome: false,
            //     loginMethod: 'self',
            // })}
            text="Continue"
            textColor={AppColor.white}
            fontSize={RFValue(14)}
            width={responsiveWidth(90)}
          />
          {/* <TouchableOpacity onPress={() => navigation.navigate(RouteNames.login)}>
                                <Text style={styles.alreadyUserText} >
                                    Already a user? <Text style={styles.loginText} >
                                        Log in
                                    </Text>
                                </Text>
                            </TouchableOpacity> */}
        </View>
      </View>
    </ImageBackground>
  );
};
const mapStateToProps = (state, own_props) => {
  return state;
};
const actions = {
  LocalSignIn,
  GetFcmToken,
  GetVechiles,
  SelectVechiles,
  setUserData,
  SetLocation,
};
export default connect(mapStateToProps, actions)(WelcomeScreen);
