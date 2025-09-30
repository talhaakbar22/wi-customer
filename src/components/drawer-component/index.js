import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppColor} from '../../constants/Colors';
import {connect} from 'react-redux';
import {CommonActions, useFocusEffect} from '@react-navigation/native';
import {Icon} from 'react-native-elements';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Divider} from 'react-native-paper';
import styles from './styles';
import {BASEURL, ENDPOINTS} from '../../config/Config';
import axios from 'axios';
import Loader from '../loader';
import {axiosHandleError} from '../../utils/helperFunctions';
import RouteNames from '../../constants/route-names';
import {useDrawerStatus} from '@react-navigation/drawer';
import screen_routes from '../../config/screen_routes';
import {useSelector} from 'react-redux';
const DrawerComponent = ({navigation, userData, clearReduxPersist}) => {
  const drawerState = useDrawerStatus();
  const [isLoading, setIsLoading] = useState(false);
  const {token} = useSelector(state => state.userReducer);
  const [unReadNotificationCount, setUnReadNotificationCount] = useState(0);
  const onUserImageContainer = () => {
    navigation.navigate(RouteNames.editProfileScreen);
  };
  const onSignupToDriveButtonPress = () => {
    Linking.openURL('https://www.winchit.co/drive#Register-as-a-Driver');
    // navigation.navigate("ProfileDetails")
  };
  const onMyJourneysPress = () => {
    navigation.navigate(RouteNames.myBookings);
  };
  const onMyVehiclesPress = () => {
    navigation.navigate(RouteNames.manageVehicles);
  };
  const onPaymentPress = () => {
    navigation.navigate(RouteNames.myTransactions);
  };
  const onHelpPress = async () => {
    const breakdownStep = await AsyncStorage.getItem(
      screen_routes.relocation_request,
    );
    const breakdownRideDetails = await AsyncStorage.getItem(
      screen_routes.relocation_request_object,
    );
    if (breakdownStep == '1' || breakdownStep == '2' || breakdownStep == '3') {
      navigation.navigate(RouteNames.helpScreen, {
        rideDetails: JSON.parse(breakdownRideDetails)?.quote?.request,
      });
    } else {
      const relocateNowStep = await AsyncStorage.getItem(
        screen_routes.relocation_now_request,
      );
      const relocateRideDetails = await AsyncStorage.getItem(
        screen_routes.relocation_now_object,
      );
      // console.log(relocateRideDetails,'relocateRideDetails')
      if (relocateNowStep == '1' || relocateNowStep == '2') {
        navigation.navigate(RouteNames.helpScreen, {
          rideDetails: {_id: JSON.parse(relocateRideDetails)?.quote?.requestId},
        });
      } else {
        const relocateLaterRideDetails = await AsyncStorage.getItem(
          screen_routes.relocateLaterObject,
        );
        if (
          relocateLaterRideDetails == undefined ||
          relocateLaterRideDetails == null
        )
          navigation.navigate(RouteNames.helpScreen, {rideDetails: null});
        else
          navigation.navigate(RouteNames.helpScreen, {
            rideDetails: JSON.parse(relocateLaterRideDetails),
          });
      }
    }
  };
  const onNotificationPress = () => {
    navigation.navigate(RouteNames.notificationScreen);
  };
  const onPromoCodePress = () => {
    navigation.navigate(RouteNames.enterPromoCodeScreen);
  };
  const onSettingsPress = () => {
    navigation.navigate(RouteNames.settingScreen);
  };
  const onSignoutPress = async () => {
    setIsLoading(true);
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
      setIsLoading(false);
    } else if (relocateNowStep != undefined || relocateNowStep != null) {
      alert(
        'You have a relocation winch going on\nYou cannot logout while a winch is going on',
      );
      setIsLoading(false);
    } else {
      const url = BASEURL + ENDPOINTS.LOGOUT;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${await AsyncStorage.getItem('token')}`,
          },
        })
        .then(async response => {
          navigation.closeDrawer();
          clearReduxPersist();
          await AsyncStorage.clear();
          setIsLoading(false);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{name: RouteNames.welcomeScreen}],
            }),
          );
        })
        .catch(error => {
          setIsLoading(false);
          axiosHandleError(
            error,
            'An error occured while logging you out\nPlease try again later',
          );
        });
    }
  };

  const deleteCustomer = async () => {
    Alert.alert('Delete Account?', `Are you sure you want to delete?`, [
      {
        text: 'Yes',
        onPress: async () => {
          setIsLoading(true);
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
            setIsLoading(false);
          } else if (relocateNowStep != undefined || relocateNowStep != null) {
            alert(
              'You have a relocation winch going on\nYou cannot logout while a winch is going on',
            );
            setIsLoading(false);
          } else {
            fetch(
              `${BASEURL}${ENDPOINTS.DELETE_CUSTOMER}/${userData?.user?._id}`,
              {
                method: 'GET',
                headers: {
                  Authorization: `Bearer ${token}`,
                  'Content-Type': 'application/json',
                },
              },
            )
              .then(async response => response.text())
              .then(async data => {
                console.log(data);
                clearReduxPersist();
                await AsyncStorage.clear();
                setIsLoading(false);
                navigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{name: RouteNames.welcomeScreen}],
                  }),
                );
                navigation.closeDrawer();
              })
              .catch(error => {
                setIsLoading(false);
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

  useEffect(() => {
    const getUnreadNotificationCount = async () => {
      if (userData?.token != null) {
        try {
          const {data} = await axios.get(
            BASEURL + ENDPOINTS.GET_UNREAD_NOTIFICATION_COUNT,
            {headers: {Authorization: `Bearer ${userData.token}`}},
          );
          setUnReadNotificationCount(`${data}`);
        } catch (error) {
          axiosHandleError(
            error,
            'An error occured while getting notification count ',
          );
        }
      }
    };
    getUnreadNotificationCount();
  }, [drawerState]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Loader
        isLoading={isLoading}
        top={responsiveHeight(40)}
        left={responsiveWidth(30)}
      />
      <View style={styles.userMainContainer}>
        <View style={styles.imageContainer}>
          {userData?.user?.avatar !== '' &&
          userData?.user?.avatar != null &&
          userData?.user?.avatar != undefined ? (
            <Image
              source={{uri: userData?.user?.avatar}}
              style={styles.profileURL}
            />
          ) : (
            <Image
              source={require('../../assets/dp.png')}
              style={styles.profileURL}
            />
          )}
        </View>
        <View style={styles.nameView}>
          <Text style={styles.nameText} numberOfLines={1}>
            {userData?.user?.firstName} {userData?.user?.surName}
          </Text>
          <View style={styles.starView}>
            {userData?.user?.rating?.currentRating ? (
              <View style={{flexDirection: 'row'}}>
                <Text numberOfLines={1} style={styles.ratingText}>
                  {parseFloat(userData?.user?.rating?.currentRating).toFixed(1)}
                </Text>
                <Icon
                  type="entypo"
                  size={responsiveFontSize(1.5)}
                  color={AppColor.starSelectedColor}
                  name="star"
                />
              </View>
            ) : (
              <View style={{flexDirection: 'row'}}>
                <Icon
                  type="entypo"
                  size={responsiveFontSize(1.5)}
                  color={AppColor.starSelectedColor}
                  name="star"
                />
                <Text numberOfLines={1} style={styles.ratingText}>
                  n/a
                </Text>
              </View>
            )}

            {/* {parseFloat(userData?.user?.rating?.currentRating).toFixed(1)} */}
          </View>
        </View>
        <TouchableOpacity onPress={onUserImageContainer}>
          <Icon
            type="ant-design"
            name="edit"
            size={responsiveFontSize(3)}
            color={AppColor.white}
          />
        </TouchableOpacity>
      </View>
      <Divider style={styles.whiteDivider} />
      <View style={styles.drawerItemsContainer}>
        <View>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onNotificationPress}>
            <View style={styles.iconContainer}>
              {unReadNotificationCount > 0 && (
                <View style={styles.notificationIconNumberContainer}>
                  <Text
                    style={[
                      styles.liveRequestAmountText,
                      {
                        fontSize:
                          unReadNotificationCount.length > 2
                            ? responsiveFontSize(1)
                            : responsiveFontSize(1.5),
                      },
                    ]}>
                    {unReadNotificationCount}
                  </Text>
                </View>
              )}
              <Icon
                type="material-icon"
                name="notifications-active"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <Text style={styles.journeyText}>Notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onMyJourneysPress}>
            <View style={styles.iconContainer}>
              <Icon
                type="font-awesome-5"
                name="route"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <Text style={styles.journeyText}>My Bookings</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onMyVehiclesPress}>
            <View style={styles.iconContainer}>
              <Icon
                type="font-awesome-5"
                name="car-side"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <Text style={styles.journeyText}>My Vehicles</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onPromoCodePress}>
            <View style={styles.iconContainer}>
              <Icon
                type="ionicon"
                name="pricetag"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <View>
              <Text style={styles.journeyText}>Promo Code</Text>
              <Text style={styles.promoCodeSubtitle}>Enter Promo code</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onPaymentPress}>
            <View style={styles.iconContainer}>
              <Icon
                type="fontisto"
                name="wallet"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <Text style={styles.journeyText}>My Transactions</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onUserImageContainer}>
            <View style={styles.iconContainer}>
              <Icon
                type="font-awesome"
                name="user"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <Text style={styles.journeyText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onHelpPress}>
            <View style={styles.iconContainer}>
              <Icon
                type="entypo"
                name="help-with-circle"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <Text style={styles.journeyText}>Help</Text>
          </TouchableOpacity>
        </View>
        <View>
          <TouchableOpacity
            style={styles.signupToDriveButtonContainer}
            onPress={onSignupToDriveButtonPress}>
            <Text style={styles.signupText}>Sign up to drive</Text>
          </TouchableOpacity>
          {/* <Button
                        backgroundColor={AppColor.white}
                        height={height * 0.06}
                        justifyContent="center"
                        onPress={onSignupToDriveButtonPress}
                        borderColor={AppColor.white}
                        borderWidth={1}
                        text="Sign up to drive"
                        textColor={AppColor.defaultBackground}
                        borderRadius={1}
                        fontSize={RFValue(14)}
                        elevation={0}
                        width={responsiveWidth(70)}
                        alignSelf="center"
                    /> */}
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={onSignoutPress}>
            <View style={styles.iconContainer}>
              <Icon
                type="material-community"
                name="logout"
                color={AppColor.white}
                size={responsiveFontSize(3)}
              />
            </View>
            <Text style={styles.journeyText}>Logout</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.drawerItemContainer} onPress={deleteCustomer}  >
                        <View style={styles.iconContainer} >
                            <Icon type="material-community" name="delete" color={AppColor.red} size={responsiveFontSize(3)} />
                        </View>
                        <Text style={styles.journeyText}>Delete Account</Text>
                    </TouchableOpacity> */}
        </View>
      </View>
    </SafeAreaView>
  );
};
const mapStateToProps = state => {
  return {
    userData: state.userReducer,
  };
};
const mapDispatchToProps = dispatch => {
  return {
    clearReduxPersist: () =>
      dispatch({
        type: 'LOGOUT',
      }),
  };
};
const actions = {};
export default connect(mapStateToProps, mapDispatchToProps)(DrawerComponent);
