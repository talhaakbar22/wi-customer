// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  Platform,
  Alert,
  Image,
  ScrollView,
  ImageBackground,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RFValue} from 'react-native-responsive-fontsize';
import {connect} from 'react-redux';
import axios from 'axios';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Icon} from 'react-native-elements';
import ImagePicker from 'react-native-image-crop-picker';
var RNFS = require('react-native-fs');
import ImageResizer from 'react-native-image-resizer';
import Toast, {DURATION} from 'react-native-easy-toast';
import {CommonActions} from '@react-navigation/native';
import {
  PERMISSIONS,
  RESULTS,
  openSettings,
  requestMultiple,
} from 'react-native-permissions';
// Constants
import {AppColor} from '../../../../constants/Colors';
const {height, width} = Dimensions.get('screen');
import {ENDPOINTS, BASEURL} from '../../../../config/Config';
import styles from './styles';
import RouteNames from '../../../../constants/route-names';
// Helpers
import {axiosHandleError} from '../../../../utils/helperFunctions';
import {LocalSignIn, setUserData} from '../../../../redux/actions/userActions';
import {
  GetVechiles,
  SelectVechiles,
} from '../../../../redux/actions/vechileActions';
// Components
import Button from '../../../../components/button-custom';
import Header from '../../../../components/header-bar';
import Loader from '../../../../components/loader';
import {TextInputNoIcon} from '../../../../components/inputs-custom';
import fonts from '../../../../constants/fonts';
import {AppImages} from '../../../../assets/Images';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import {AccessToken, LoginManager} from 'react-native-fbsdk-next';
// import ImagePicker from 'react-native-image-crop-picker'
import {Divider} from 'react-native-paper';

import queryString from 'query-string';

const VehicleDetailsScreen = ({
  navigation,
  route,
  LocalSignIn,
  GetVechiles,
  SelectVechiles,
  setUserData,
}) => {
  const toastRef = useRef();
  const [vehicleRegistrationNumber, setVehicleRegistrationNumber] =
    useState('');
  const [makeModel, setMakeModel] = useState('');
  const [avatar, setAvatar] = useState(
    'https://res.cloudinary.com/dogufahvv/image/upload/default.jpg',
  );
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [image, setImage] = useState(
    'https://res.cloudinary.com/dogufahvv/image/upload/default.jpg',
  );
  const [imageBase64, setImageBase64] = useState('');
  const [emailRegex] = useState(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/);
  const [email, setEmail] = useState(null);
  const [firstName, setFirstName] = useState(null);
  const [surName, setSurName] = useState(null);
  const [buttonEnabled, setButtonEnabled] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const getUserLibraryPermission = () => {
    // onUploadImagePress()
    if (Platform.OS == 'android') {
      requestMultiple(
        Platform.Version >= 33
          ? [PERMISSIONS.ANDROID.READ_MEDIA_IMAGES]
          : [PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE],
      ).then(statuses => {
        if (
          statuses[
            Platform.Version >= 33
              ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
              : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
          ] === RESULTS.GRANTED
        ) {
          onUploadImagePress();
        } else {
          Alert.alert(
            'Error',
            'Please allow Winchit to use media. Winchit uses media to help you select the perfect display image for your profile.',
            [
              {
                text: 'Ok',
                onPress: () => openSettings(),
              },
            ],
          );
        }
      });
    } else {
      requestMultiple([PERMISSIONS.IOS.PHOTO_LIBRARY]).then(statuses => {
        if (
          statuses[PERMISSIONS.IOS.PHOTO_LIBRARY] === RESULTS.GRANTED ||
          statuses[PERMISSIONS.IOS.PHOTO_LIBRARY] === RESULTS.LIMITED
        ) {
          onUploadImagePress();
        } else {
          Alert.alert(
            'Error',
            'Please allow Winchit to use media. Winchit uses media to help you select the perfect display image for your profile.',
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
  const onUploadImagePress = async () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
      includeBase64: false,
    })
      .then(async image => {
        ImageResizer.createResizedImage(
          image.path,
          500,
          500,
          'JPEG',
          50,
          0,
        ).then(response => {
          RNFS.readFile(response.uri, 'base64')
            .then(async res => {
              setAvatar(res);
              toastRef.current.show('Image uploaded', DURATION.LENGTH_SHORT);
            })
            .catch(err => {});
        });
      })
      .catch(err => {});
  };
  const onRegisterButtonPress = async isSkip => {
    if (vehicleRegistrationNumber === '' && isSkip == false) {
      alert('Please enter Car Registration Number!');
    } else if (makeModel === '' && isSkip == false) {
      alert('Please enter Make and Model of Vehicle!');
    } else {
      setLoading(true);
      setButtonDisabled(true);
      axios
        .post(
          BASEURL + ENDPOINTS.REGISTER_STEP_3,
          {
            avatar: isSkip ? '' : avatar,
            vehicleMake: isSkip ? '' : makeModel,
            vehicleRegistration: isSkip ? '' : vehicleRegistrationNumber,
          },
          {
            headers: {
              Authorization: `Bearer ${await AsyncStorage.getItem('token')}`,
            },
          },
        )
        .then(async response => {
          LocalSignIn(await AsyncStorage.getItem('token'), true);
          setUserData(response.data.user);
          if (isSkip == false) {
            const vehicle = {
              vehicleId: response.data.vehicle._id,
              make_model: response.data.vehicle.make,
              registration_no: response.data.vehicle.registration,
            };
            GetVechiles([vehicle]);
            SelectVechiles(vehicle);
          }
          await AsyncStorage.removeItem(RouteNames.registerationStep1Screen);
          setTimeout(() => {
            setLoading(false);
            setButtonDisabled(false);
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
          }, 1000);
        })
        .catch(error => {
          setButtonDisabled(false);
          setLoading(false);
          axiosHandleError(
            error,
            'An error occured while updating your profile\nPlease try again later',
          );
        });
    }
  };
  const buttonDisableCheck = () => {
    if (
      vehicleRegistrationNumber?.trim()?.length > 1 &&
      makeModel?.trim()?.length > 1
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  };
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '758443170170-g5vn61rbe9ori51rp8kr5serfkm897pq.apps.googleusercontent.com',
      offlineAccess: true,
      forceConsentPrompt: true,
    });
  }, []);
  useEffect(buttonDisableCheck, [vehicleRegistrationNumber, makeModel, avatar]);
  const selectImage = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
      cropperCircleOverlay: true,
      mediaType: 'photo',
    }).then(image => {
      if (image.size > 5000000) {
        alert('File size too big\nMax 5b allowed');
      } else {
        RNFS.readFile(image.path, 'base64')
          .then(response => {
            setImage(image.path);
            setImageBase64(response);
          })
          .catch(error => {});
      }
    });
  };
  const onTermConditionCheckboxPress = () => {
    setAcceptTerms(!acceptTerms);
  };
  const onTermsAndConditionDetailsPress = () => {
    navigation.navigate(RouteNames.termsAndServiceScreen);
  };
  const uploadImageAndThenData = async () => {
    setLoading(true);
    const config = {
      headers: {
        Authorization: `Bearer ${await AsyncStorage.getItem('token')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    };
    await axios
      .post(
        BASEURL + ENDPOINTS.UPDATE_PROFILE_PICTURE,
        queryString.stringify({
          image: imageBase64,
        }),
        config,
      )
      .then(async response => {
        console.log(
          '🚀 ~ file: index.js:76 ~ uploadImageAndThenData ~ response:',
          response,
        );
        if (response.data) {
          await axios
            .post(
              BASEURL + ENDPOINTS.UPDATE_PROFILE,
              {
                firstName: firstName,
                surName: surName,
                email: email,
              },
              config,
            )
            .then(async response => {
              if (response.data) {
                setUserData(response.data.user);
                await AsyncStorage.setItem(
                  'user',
                  JSON.stringify(response.data.user),
                );
                toastRef.current.show('Profile Updated', DURATION.LENGTH_SHORT);
                setLoading(false);
                await AsyncStorage.removeItem(
                  RouteNames.registerationStep1Screen,
                );
                setTimeout(() => {
                  setLoading(false);
                  // setButtonDisabled(false)
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [
                        {
                          name: RouteNames.dashboard,
                          params: {
                            showVehicleModel: true,
                          },
                        },
                      ],
                    }),
                  );
                }, 1000);
              } else {
                setLoading(false);
              }
            })
            .catch(error => {
              setLoading(false);
              Alert.alert('Error', JSON.stringify(error));
            });
        } else {
          setLoading(false);
        }
      })
      .catch(error => {
        console.log(
          '🚀 ~ file: index.js:94 ~ uploadImageAndThenData ~ error:',
          error.message,
        );
        setLoading(false);
        Alert.alert('Error', JSON.stringify(error));
      });
  };
  const uploadDataOnly = async () => {
    setLoading(true);
    const config = {
      headers: {
        Authorization: `Bearer ${await AsyncStorage.getItem('token')}`,
      },
    };
    await axios
      .post(
        BASEURL + ENDPOINTS.UPDATE_PROFILE,
        {
          firstName: firstName,
          surName: surName,
          email: email,
        },
        config,
      )
      .then(async response => {
        if (response.data) {
          setUserData(response.data.user);
          await AsyncStorage.setItem(
            'user',
            JSON.stringify(response.data.user),
          );
          toastRef.current.show('Profile Updated', DURATION.LENGTH_SHORT);
          setLoading(false);
          await AsyncStorage.removeItem(RouteNames.registerationStep1Screen);
          setTimeout(() => {
            setLoading(false);
            // /(false)
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: RouteNames.dashboard,
                    params: {
                      showVehicleModel: true,
                    },
                  },
                ],
              }),
            );
          }, 1000);
        } else {
          setLoading(false);
        }
      })
      .catch(error => {
        setLoading(false);
        Alert.alert('Error', JSON.stringify(error));
      });
  };
  const onUpdateProfilePress = async () => {
    if (email == '') {
      Alert.alert('Error', 'Email cannot be empty');
    } else if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email');
    } else if (firstName == '') {
      Alert.alert('Error', 'First name cannot be empty');
    } else if (surName == '') {
      Alert.alert('Error', 'Surname cannot be empty');
    } else if (acceptTerms == false) {
      Alert.alert('Error', 'Please accept terms & services');
    } else {
      if (imageBase64 == '') {
        uploadDataOnly();
      } else {
        uploadImageAndThenData();
      }
    }
  };
  const onSignupWithGooglePress = async () => {
    try {
      setLoading(true);
      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
      // Get the users ID token
      const {idToken} = await GoogleSignin.signIn();
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      // Sign-in the user with the credential
      const {user} = await auth().signInWithCredential(googleCredential);
      console.log('🚀 ~ onSignupWithGooglePress ~ user:', user);
      const {displayName, email, photoURL} = user;
      const fName = displayName.split(' ');
      setFirstName(fName[0] || '');
      setSurName(fName[1] || '');
      setEmail(email);
      setAvatar(photoURL);
      setLoading(false);
      // navigation.navigate(RouteNames.getOtpOnlySocialLogin, {
      //     token: idToken,
      //     location: location,
      //     loginMethod: 'google',
      // })
    } catch (error) {
      console.log('🚀 ~ onSignupWithGooglePress ~ error:', error);
      setLoading(false);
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
        console.log('🚀 ~ onSignupWithFacebookPress ~ data.accessToken:', data);
      }
    } catch (error) {
      console.log('🚀 ~ onSignupWithFacebookPress ~ error:', error);
    }
  };

  return (
    <ImageBackground
      source={AppImages.personal_info}
      style={styles.mainContainer}>
      <Loader isLoading={loading} top={responsiveHeight(35)} />
      <TouchableOpacity
        style={styles.hamburgerIconContainer}
        onPress={() => navigation.navigate(RouteNames.welcomeScreen)}>
        <Icon type="entypo" size={23} color="#000" name="chevron-thin-left" />
      </TouchableOpacity>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
        }}
        contentContainerStyle={{
          flexGrow: 1,
        }}>
        <View style={styles.container}>
          <View style={styles.imageContainer}>
            <Image source={{uri: image}} style={styles.image} />
            <TouchableOpacity
              style={styles.iconContainer}
              onPress={selectImage}>
              <Ionicons name="camera-outline" color="white" size={20} />
            </TouchableOpacity>
          </View>
          <View>
            <View style={styles.notRecievedView}>
              <TextInputNoIcon
                value={firstName}
                onChangeText={setFirstName}
                placeholder="First Name"
                style={{width: responsiveWidth(44), margin: 3}}
              />
              <TextInputNoIcon
                value={surName}
                onChangeText={setSurName}
                placeholder="Surname"
                style={{width: responsiveWidth(44), margin: 3}}
              />
            </View>
            <TextInputNoIcon
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              autoCapitalize={false}
            />
            <View style={styles.acceptView}>
              <TouchableOpacity onPress={onTermConditionCheckboxPress}>
                <Image
                  source={
                    acceptTerms ? AppImages.checkBox : AppImages.unCheckBox
                  }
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
          </View>

          <View style={styles.buttonView}>
            <Button
              // disabled={!buttonEnabled}
              backgroundColor={AppColor.defaultBackground}
              borderColor={AppColor.defaultBackground}
              height={responsiveHeight(6)}
              borderRadius={5}
              justifyContent="center"
              onPress={onUpdateProfilePress}
              text="Continue"
              textColor={AppColor.white}
              fontSize={RFValue(14)}
              width={responsiveWidth(90)}
            />
          </View>
          <View style={styles.dividerMainContainer}>
            <View>
              <Divider style={styles.divider} />
              <Divider style={styles.divider} />
            </View>
            <Text style={styles.dividerText}>OR</Text>
            <View>
              <Divider style={styles.divider} />
              <Divider style={styles.divider} />
            </View>
          </View>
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
        </View>
      </ScrollView>
      <Toast ref={toastRef} />
    </ImageBackground>
  );
};
const actions = {LocalSignIn, GetVechiles, SelectVechiles, setUserData};
export default connect(null, actions)(VehicleDetailsScreen);
