// Libraries
import React, {useState, useRef} from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Text,
  Alert,
} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {connect, useDispatch} from 'react-redux';
import ImagePicker from 'react-native-image-crop-picker';
import Toast, {DURATION} from 'react-native-easy-toast';
import RNFS from 'react-native-fs';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getStatusBarHeight} from 'react-native-status-bar-height';
// Constants
import {CommonActions, useFocusEffect} from '@react-navigation/native';
import RouteNames from '../../constants/route-names';
import styles from './styles';
import {AppColor} from '../../constants/Colors';
import {BASEURL, ENDPOINTS} from '../../config/Config';
// Helpers
import {setCouponInUse, setUserData} from '../../redux/actions/userActions';
// Components
import HeaderTitle from '../../components/header-title';
import Button from '../../components/button-custom';
import {TextInputNoIcon} from '../../components/inputs-custom';
import Loader from '../../components/loader';
import {useSelector} from 'react-redux';
import screen_routes from '../../config/screen_routes';
import {axiosHandleError} from '../../utils/helperFunctions';
import {RFValue} from 'react-native-responsive-fontsize';
import queryString from 'query-string';

const EditProfile = props => {
  const toastRef = useRef();
  const [emailRegex] = useState(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/);
  const [email, setEmail] = useState(props.userdata.user.email);
  const [firstName, setFirstName] = useState(props.userdata.user.firstName);
  const [surName, setSurName] = useState(props.userdata.user.surName);
  // const [phoneNumber, setPhoneNumber] = useState(props.userdata.user.phone)
  const dispatch = useDispatch();
  const [image, setImage] = useState(
    props.userdata.user.avatar
      ? props.userdata.user.avatar
      : 'https://res.cloudinary.com/dogufahvv/image/upload/default.jpg',
  );
  const [imageBase64, setImageBase64] = useState('');
  const [loading, setLoading] = useState(false);
  const {token} = useSelector(state => state.userReducer);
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
  const uploadImageAndThenData = async () => {
    setLoading(true);
    const config = {
      headers: {
        Authorization: `Bearer ${props.userdata.token}`,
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
                props.setUserData(response.data.user);
                await AsyncStorage.setItem(
                  'user',
                  JSON.stringify(response.data.user),
                );
                toastRef.current.show('Profile Updated', DURATION.LENGTH_SHORT);
                setLoading(false);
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
        Authorization: `Bearer ${props.userdata.token}`,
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
          props.setUserData(response.data.user);
          await AsyncStorage.setItem(
            'user',
            JSON.stringify(response.data.user),
          );
          toastRef.current.show('Profile Updated', DURATION.LENGTH_SHORT);
          setLoading(false);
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
    } else {
      if (imageBase64 == '') {
        uploadDataOnly();
      } else {
        uploadImageAndThenData();
      }
    }
  };
  const couponDetails = useSelector(state => state.userReducer?.couponInUse);
  const deleteCustomer = async () => {
    Alert.alert('Delete Account?', `Are you sure you want to delete?`, [
      {
        text: 'Yes',
        onPress: async () => {
          setLoading(true);
          let breakdownStep = await AsyncStorage.getItem(
            screen_routes.relocation_request,
          );
          let relocateNowStep = await AsyncStorage.getItem(
            screen_routes.relocation_now_request,
          );
          if (breakdownStep != undefined || breakdownStep != null) {
            alert(
              'You have a breakdown winch going on\nYou cannot logout while a winch is going on',
            );
            setLoading(false);
          } else if (relocateNowStep != undefined || relocateNowStep != null) {
            alert(
              'You have a relocation winch going on\nYou cannot logout while a winch is going on',
            );
            setLoading(false);
          } else {
            console.log(
              `${BASEURL}${ENDPOINTS.DELETE_CUSTOMER}/${props.userdata.user._id}`,
            );
            fetch(
              `${BASEURL}${ENDPOINTS.DELETE_CUSTOMER}/${props.userdata.user._id}`,
              {
                method: 'GET',
                headers: {
                  Authorization: `Bearer ${token}`,
                  'Content-Type': 'application/json',
                },
              },
            )
              .then(
                async response => response.text(),
                dispatch(setCouponInUse('')),
              )
              .then(async data => {
                console.log(data);
                await AsyncStorage.clear();
                await AsyncStorage.removeItem('inUseCoupon');

                setLoading(false);
                props?.navigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{name: RouteNames.welcomeScreen}],
                  }),
                );
                props?.navigation.closeDrawer();
              })
              .catch(error => {
                setLoading(false);
                axiosHandleError(
                  error,
                  'An error occured while logging you out\nPlease try again later',
                );
              });
          }
        },
      },
      {
        text: 'No',
      },
    ]);
  };
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        height: responsiveHeight(95) - getStatusBarHeight(true),
        flexGrow: 1,
      }}>
      <View style={styles.container}>
        <Loader isLoading={loading} top={responsiveHeight(40)} />
        <HeaderTitle
          title="Edit Profile"
          onPress={() => {
            props.navigation.goBack();
          }}
        />
        <View style={styles.imageContainer}>
          <Image source={{uri: image}} style={styles.image} />
          <TouchableOpacity style={styles.iconContainer} onPress={selectImage}>
            <Ionicons name="camera-outline" color="white" size={20} />
          </TouchableOpacity>
        </View>
        <TextInputNoIcon
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
        />
        {/* <View
                    style={{
                        marginTop: 20,
                        marginHorizontal: '5%'
                    }}
                >
                    <Text style={styles.inputText}>Email</Text>
                    <TextInput
                        style={styles.textInput}
                        autoCapitalize={"none"}
                        keyboardType={"default"}
                        enablesReturnKeyAutomatically
                        returnKeyType={"done"}
                        value={email}
                        onChangeText={setEmail}
                    ></TextInput>
                </View> */}
        {/* <View
                    style={{
                        marginTop: 20,
                        marginHorizontal: '5%'
                    }}
                >
                    <Text style={styles.inputText}>Phone Number</Text>
                    <TextInput
                        style={styles.textInput}
                        autoCapitalize={"none"}
                        keyboardType={"default"}
                        enablesReturnKeyAutomatically
                        returnKeyType={"done"}
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                    ></TextInput>
                </View> */}
        <TextInputNoIcon
          value={firstName}
          onChangeText={setFirstName}
          placeholder="First Name"
        />
        {/* <View
                    style={{
                        marginTop: 20,
                        marginHorizontal: '5%'
                    }}
                >
                    <Text style={styles.inputText}>First Name</Text>
                    <TextInput
                        style={styles.textInput}
                        autoCapitalize={"none"}
                        keyboardType={"default"}
                        enablesReturnKeyAutomatically
                        returnKeyType={"done"}
                        value={firstName}
                        onChangeText={setFirstName}
                    ></TextInput>
                </View> */}
        <TextInputNoIcon
          value={surName}
          onChangeText={setSurName}
          placeholder="Surname"
        />
        <View style={styles.forgotView}>
          <TouchableOpacity onPress={deleteCustomer}>
            <Text style={styles.forgotText}>Delete Account?</Text>
          </TouchableOpacity>
        </View>
        {/* <View
                    style={{
                        marginTop: 20,
                        marginHorizontal: '5%'
                    }}
                >
                    <Text style={styles.inputText}>Surname</Text>
                    <TextInput
                        style={styles.textInput}
                        autoCapitalize={"none"}
                        keyboardType={"default"}
                        enablesReturnKeyAutomatically
                        returnKeyType={"done"}
                        value={surName}
                        onChangeText={setSurName}
                    ></TextInput>
                </View> */}
        <View style={{position: 'absolute', bottom: 35, right: 0, left: 0}}>
          <Button
            backgroundColor={AppColor.defaultBackground}
            height={responsiveHeight(6)}
            width={'80%'}
            marginTop={20}
            borderRadius={20}
            justifyContent="center"
            // marginTop={this.state.breakDownAcceptedView ? height * 0.12 : height * 0.12}
            onPress={onUpdateProfilePress}
            text={'Update'}
            textColor={'white'}
            fontSize={RFValue(14)}
            marginHorizontal={'10%'}
          />
        </View>
      </View>
      <Toast ref={toastRef} style={{bottom: 78}} />
    </ScrollView>
  );
};
const mapStateToProps = state => {
  return {
    userdata: state.userReducer,
  };
};

const actions = {setUserData};
export default connect(mapStateToProps, actions)(EditProfile);
