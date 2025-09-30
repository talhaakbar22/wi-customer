// Libraries
import React, {useEffect, useRef, useState} from 'react';
import {View, Image, StatusBar, StyleSheet} from 'react-native';
import {Notifications} from 'react-native-notifications';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {CommonActions} from '@react-navigation/native';
import axios from 'axios';
import {axiosHandleError} from '../../utils/helperFunctions';

// Constants
import {BASEURL, ENDPOINTS} from '../../config/Config';
import RouteNames from '../../constants/route-names';
// Helpers
import {LocalSignIn, setUserData} from '../../redux/actions/userActions';
import {GetVechiles, SelectVechiles} from '../../redux/actions/vechileActions';
import {AppImages} from '../../assets/Images';
import {height, width} from '../../constants/Dimens';
import {AppColor} from '../../constants/Colors';
import screen_routes from '../../config/screen_routes';
import analytics from '@react-native-firebase/analytics';
import Loader from './../../components/loader';
import {
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Animated} from 'react-native';

// Components

const Splash = ({navigation}) => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);

  const LocalLogin = (Token, Verify) => dispatch(LocalSignIn(Token, Verify));
  const LocalSetUserData = data => dispatch(setUserData(data));
  const SetVehiclesInRedxu = data => dispatch(GetVechiles(data));
  const SetSelectedVehicleInRedux = data => dispatch(SelectVechiles(data));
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
  const getUserVehicles = async Token => {
    const url = BASEURL + ENDPOINTS.GET_VEHICLES;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then(response => {
        console.log('response of get vehicles', response);
        if (response.data.vehicle) {
          let temp = [];
          response.data.vehicle.forEach(element => {
            temp.push({
              vehicleId: element._id,
              make_model: element.make,
              registration_no: element.registration,
            });
          });
          SetVehiclesInRedxu(temp);
          SetSelectedVehicleInRedux(temp[0]);
        }
      });
  };
  const navigateToBreakdownNavigation = (data, notifType) => {
    if (notifType != undefined) {
      if (notifType == 'quote') {
        let nav_quote = {
          quote: data.quote,
          request: data.request,
          driver: data.driver,
          vehicle: data.vehicle,
        };
        let myQuote = data.quote;
        myQuote['breakdownRequestId'] = data.request.firebase_id;
        navigation.replace(RouteNames.breakdownNavigationScreen, {
          quote: nav_quote,
          item: myQuote,
        });
      } else {
        let nav_quote = {
          quote: data.request[0].selectedQuoteId,
          request: data.request[0],
          driver: data.request[0].driverId,
          vehicle: data.request[0].selectedQuoteId?.vehicleId,
        };
        let myQuote = data.request[0].selectedQuoteId;
        myQuote['breakdownRequestId'] = data.request[0].firebase_id;
        if (type == 'message') {
          navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [
                {
                  name: RouteNames.breakdownNavigationScreen,
                  params: {
                    quote: nav_quote,
                    item: myQuote,
                  },
                },
                {
                  name: RouteNames.chatScreen,
                  params: {
                    quote: nav_quote,
                    refCollection: '/bookings/',
                    breakdownRequestId: data.request[0].firebase_id,
                    relocateRequestId: data.request[0].firebase_id,
                  },
                },
              ],
            }),
          );
        } else {
          navigation.replace(RouteNames.breakdownNavigationScreen, {
            quote: nav_quote,
            item: myQuote,
          });
        }
      }
    }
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
      console.log('step 1 for relocation');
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
    } else if (relocation_step === '2') {
      console.log('step 2 for relocation');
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
    } else if (relocation_step === '3') {
      console.log('step 3 for relocation');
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
    } else {
      let relocation_now_step = await AsyncStorage.getItem(
        screen_routes.relocation_now_request,
      );
      let relocation_now_id = await AsyncStorage.getItem(
        screen_routes.relocation_now_object,
      );
      console.log('relocation_now_step', relocation_now_step);

      if (relocation_now_step === '1') {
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
      } else if (relocation_now_step === '2') {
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
        console.log('otpotpotp otp: ' + otp);

        if (otp === '1') {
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

    let relocation_now_step = await AsyncStorage.getItem(
      screen_routes.relocation_now_request,
    );
    let otp = await AsyncStorage.getItem('otp');

    // if (relocation_now_step === null || otp === null)
    if (otp === null) {
      console.log('relocation_now_step is null');
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: RouteNames.welcomeScreen,
            },
          ],
        }),
      );
    }
  };

  const checkDataInAsyncStorage = async () => {
    let Token = await AsyncStorage.getItem('token');
    // console.log('Token: ' + Token);
    let Verify = await AsyncStorage.getItem('verify');
    // console.log('Verify: ' + Verify);
    if (Token === null) {
      setTimeout(() => {
        navigation.replace(RouteNames.welcomeScreen);
      }, 1000);
    }
    let User = await getProfile(Token);
    // console.log('USer: ' + JSON.stringify(User));
    if (User != null) {
      if (Token === null) {
        setTimeout(() => {
          navigation.replace(RouteNames.welcomeScreen);
        }, 1000);
      } else {
        console.log(
          'the app is now in the block where user has value, token has value but verify has no value',
        );
        await getUserVehicles(Token);
        LocalSetUserData(User);
        LocalLogin(Token, Verify);
        findRelocationScreen(Token);
        setIsLoading(false);
      }
    } else {
      await AsyncStorage.clear();
      setTimeout(() => {
        navigation.replace(RouteNames.welcomeScreen);
      }, 1000);
    }
  };
  useEffect(() => {
    analytics().logScreenView({
      screen_name: 'splashScreen',
      screen_class: 'splashScreen',
    });
    // checkDataInAsyncStorage()
    Notifications.registerRemoteNotifications();
    Notifications.events().registerNotificationReceivedForeground(
      (notification, completion) => {
        completion({alert: true, sound: true, badge: true});
      },
    );
    Notifications.events().registerNotificationOpened(
      (notification, completion) => {
        processNotification(
          notification.payload.subtitle,
          notification.payload.resource_id,
        );
      },
    );
    messaging().onMessage(async remoteMessage => {
      localNotification(remoteMessage);
    });
    messaging().onNotificationOpenedApp(async remoteMessage => {
      processNotification(
        remoteMessage.data.resource_type,
        remoteMessage.data.resource_id,
      );
    });
    messaging()
      .getInitialNotification()
      .then(async remoteMessage => {
        if (remoteMessage) {
          processNotification(
            remoteMessage.data.resource_type,
            remoteMessage.data.resource_id,
          );
        } else {
          await checkDataInAsyncStorage();
          // setTimeout(() => {
          //     navigation.replace(RouteNames.welcomeScreen)
          // }, 2000);
        }
      });
  }, []);
  const processNotification = async (type, id) => {
    console.log(type, id, 'test');
    await checkDataInAsyncStorage();
    let relocation_step = await AsyncStorage.getItem(
      screen_routes.relocation_request,
    );
    let relocation_now_step = await AsyncStorage.getItem(
      screen_routes.relocation_now_request,
    );
    if (type == 'support_request') {
      setTimeout(() => {
        navigation.replace(RouteNames.adminChatScreen, {
          adminChatId: id,
          isFromNotification: true,
        });
      }, 2000);
    } else if (
      (relocation_step != undefined && relocation_step != null) ||
      (relocation_now_step != undefined && relocation_now_step != null)
    ) {
      console.log('here');
      navigation.navigate(RouteNames.welcomeScreen);
    } else {
      if (type == 'quote') {
        const url = `${BASEURL}${ENDPOINTS.CUSTOMER_GET_QUOTE_FROM_NOTIFICATION}/${id}`;
        axios
          .get(url)
          .then(response => {
            if (response.data.status == true) {
              if (
                response.data.request.status == 'Cancelled' ||
                response.data.request.status == 'Completed' ||
                response.data.request.status == 'Driver_Cancelled'
              ) {
                if (response.data.request.status == 'Completed') {
                  if (
                    response.data.request.feedbackByCustomer.rating != undefined
                  ) {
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
                  } else {
                    navigation.replace(RouteNames.rateDriverScreen, {
                      quote: {
                        quote: response.data.quote,
                      },
                      driver: response.data.driver,
                      requestId: response.data.request.firebase_id,
                      customerId: response.data.customer._id,
                      parentNode:
                        response.data.request.requestType == 'breakdown'
                          ? '/reviews'
                          : response.data.request.requestType == 'RelocateNow'
                          ? '/relocation_reviews'
                          : '/relocation_schedule',
                    });
                  }
                } else {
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
              } else {
                if (response.data.request.requestType === 'breakdown') {
                  if (
                    response.data.request.status === 'Assigned' ||
                    response.data.request.status === 'Arrived' ||
                    response.data.request.status === 'driver_started' ||
                    response.data.request.status === 'InProgress'
                  ) {
                    navigateToBreakdownNavigation(response.data, type);
                  } else {
                    navigation.replace(
                      RouteNames.breakdownCreateRequestScreen,
                      {
                        id: response.data.request.firebase_id,
                        obj: response.data.request,
                      },
                    );
                  }
                } else if (
                  response.data.request.requestType === 'RelocateNow'
                ) {
                  if (
                    response.data.request.status === 'Assigned' ||
                    response.data.request.status === 'Arrived' ||
                    response.data.request.status === 'driver_started' ||
                    response.data.request.status === 'InProgress' ||
                    response.data.request.status === 'keysPickedUp'
                  ) {
                    navigation.replace(RouteNames.relocateNowNavigationScreen, {
                      item: {
                        ...response.data.quote,
                        relocateRequestId: response.data.request.firebase_id,
                      },
                      driver: response.data.driver,
                      quote: response.data.quote,
                    });
                  } else {
                    navigation.replace(RouteNames.relocationGetQuotesScreen, {
                      request: response.data.request.firebase_id,
                      mongoDbId: response.data.request._id,
                    });
                  }
                } else if (
                  response.data.request.requestType === 'RelocateScheduled'
                ) {
                  if (
                    response.data.request.status === 'Assigned' ||
                    response.data.request.status === 'Arrived' ||
                    response.data.request.status === 'driver_started' ||
                    response.data.request.status === 'InProgress' ||
                    response.data.request.status === 'keysPickedUp'
                  ) {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 1,
                        routes: [
                          {name: RouteNames.dashboard},
                          {
                            name: RouteNames.relocateLaterNavigationScreen,
                            params: {
                              item: response.data.request,
                              driver: response.data.driver,
                            },
                          },
                        ],
                      }),
                    );
                  } else {
                    let item = response.data.request;
                    item['customer'] = response.data.customer;
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 2,
                        routes: [
                          {name: RouteNames.dashboard},
                          {name: RouteNames.myBookings},
                          {
                            name: RouteNames.relocateLaterRequestDetailScreen,
                            params: {item: item},
                          },
                        ],
                      }),
                    );
                  }
                }
              }
            }
          })
          .catch(error => {});
      } else {
        const url = `${BASEURL}${ENDPOINTS.CUSTOMER_GET_BOOKING_FROM_NOTIFICATION}/${id}`;
        axios
          .get(url)
          .then(response => {
            if (
              response.data.request[0].status == 'Expired' ||
              response.data.request[0].status == 'Completed' ||
              response.data.request[0].status == 'Cancelled' ||
              response.data.request[0].status == 'Driver_Cancelled'
            ) {
              if (response.data.request[0].status == 'Completed') {
                if (
                  response.data.request[0].feedbackByCustomer.rating !=
                  undefined
                ) {
                  navigation.replace(RouteNames.dashboard);
                } else {
                  if (response.data.request[0].requestType == 'breakdown') {
                    navigation.replace(RouteNames.rateDriverScreen, {
                      quote: {
                        quote: {
                          ...response.data.request[0].selectedQuoteId,
                          requestId: response.data.request[0]._id,
                        },
                      },
                      driver: response.data.request[0].driverId,
                      requestId: response.data.request[0].firebase_id,
                      customerId: response.data.request[0].customer._id,
                      parentNode: '/reviews',
                    });
                  } else if (
                    response.data.request[0].requestType == 'RelocateNow'
                  ) {
                    navigation.replace(RouteNames.rateDriverScreen, {
                      quote: {
                        ...response.data.request[0].selectedQuoteId,
                        relocateRequestId: response.data.request[0].firebase_id,
                      },
                      driver: response.data.request[0].driverId,
                      requestId: response.data.request[0].firebase_id,
                      customerId: response.data.request[0].customer._id,
                      parentNode: '/relocation_reviews',
                    });
                  } else {
                    navigation.replace(RouteNames.rateDriverScreen, {
                      quote: response.data.request[0],
                      driver: response.data.request[0].driverId,
                      requestId: response.data.request[0].firebase_id,
                      customerId: response.data.request[0].customer._id,
                      parentNode: '/relocation_schedule',
                    });
                  }
                  // navigation.replace(RouteNames.rateDriverScreen, {
                  //     quote: response.data.request[0].requestType == 'breakdown' ? response.data.request[0].selectedQuoteId :
                  //         response.data.request[0].requestType == 'RelocateNow' ? { ...response.data.request[0].selectedQuoteId, relocateRequestId: response.data.request[0].firebase_id, } :
                  //             response.data.request[0],
                  //     // quote: {
                  //     //     ...response.data.request[0].selectedQuoteId,
                  //     //     relocateRequestId: response.data.request[0].firebase_id,
                  //     // },
                  //     driver: response.data.request[0].driverId,
                  //     requestId: response.data.request[0].firebase_id,
                  //     customerId: response.data.request[0].customer._id,
                  //     parentNode: response.data.request[0].requestType == 'breakdown' ? '/reviews'
                  //         : response.data.request[0].requestType == 'RelocateNow' ? '/relocation_reviews'
                  //             : '/relocation_schedule',
                  // })
                }
              } else {
                navigation.replace(RouteNames.dashboard);
              }
            } else {
              if (response.data.request[0].requestType == 'breakdown') {
                if (
                  response.data.request[0].status === 'Assigned' ||
                  response.data.request[0].status === 'Arrived' ||
                  response.data.request[0].status === 'driver_started' ||
                  response.data.request[0].status === 'InProgress'
                ) {
                  let nav_quote = {
                    quote: response.data.request[0].selectedQuoteId,
                    request: response.data.request[0],
                    driver: response.data.request[0].driverId,
                    vehicle:
                      response.data.request[0].selectedQuoteId?.vehicleId,
                  };
                  let myQuote = response.data.request[0].selectedQuoteId;
                  myQuote['breakdownRequestId'] =
                    response.data.request[0].firebase_id;
                  if (type == 'message') {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 1,
                        routes: [
                          {
                            name: RouteNames.breakdownNavigationScreen,
                            params: {
                              quote: nav_quote,
                              item: myQuote,
                            },
                          },
                          {
                            name: RouteNames.chatScreen,
                            params: {
                              quote: nav_quote,
                              refCollection: '/bookings/',
                              breakdownRequestId:
                                response.data.request[0].firebase_id,
                              relocateRequestId:
                                response.data.request[0].firebase_id,
                            },
                          },
                        ],
                      }),
                    );
                  } else {
                    navigation.replace(RouteNames.breakdownNavigationScreen, {
                      quote: nav_quote,
                      item: myQuote,
                    });
                  }
                } else {
                  navigation.replace(RouteNames.breakdownCreateRequestScreen, {
                    id: response.data.request[0].firebase_id,
                    obj: response.data.request[0],
                  });
                }
                // let nav_quote = {
                //     quote: response.data.request[0].selectedQuoteId
                // }
                // let myQuote = response.data.request[0].selectedQuoteId
                // myQuote["breakdownRequestId"] = response.data.request[0].firebase_id
                // navigation.replace(RouteNames.breakdownNavigationScreen, {
                //     quote: nav_quote,
                //     item: myQuote
                // });
              } else if (
                response.data.request[0].requestType == 'RelocateNow'
              ) {
                if (
                  response.data.request[0].status === 'Assigned' ||
                  response.data.request[0].status === 'Arrived' ||
                  response.data.request[0].status === 'driver_started' ||
                  response.data.request[0].status === 'InProgress' ||
                  response.data.request[0].status === 'keysPickedUp'
                ) {
                  let myQuote = response.data.request[0].selectedQuoteId;
                  myQuote['relocateRequestId'] =
                    response.data.request[0].firebase_id;
                  if (type == 'message') {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 1,
                        routes: [
                          {
                            name: RouteNames.relocateNowNavigationScreen,
                            params: {
                              item: myQuote,
                              driver: response.data.request[0].driverId,
                            },
                          },
                          {
                            name: RouteNames.chatScreen,
                            params: {
                              quote: myQuote,
                              refCollection: '/relocation_requests/',
                              breakdownRequestId: response.data.request[0]._id,
                              relocateRequestId:
                                response.data.request[0].firebase_id,
                            },
                          },
                        ],
                      }),
                    );
                  } else {
                    navigation.replace(RouteNames.relocateNowNavigationScreen, {
                      item: myQuote,
                      driver: response.data.request[0].driverId,
                    });
                  }
                } else {
                  navigation.replace(RouteNames.relocationGetQuotesScreen, {
                    request: response.data.request[0],
                    mongoDbId: response.data.request[0]._id,
                  });
                }
              } else if (
                response.data.request[0].requestType == 'RelocateScheduled'
              ) {
                if (
                  response.data.request[0].status === 'Assigned' ||
                  response.data.request[0].status === 'Arrived' ||
                  response.data.request[0].status === 'driver_started' ||
                  response.data.request[0].status === 'InProgress' ||
                  response.data.request[0].status === 'keysPickedUp'
                ) {
                  if (type == 'message') {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 1,
                        routes: [
                          {name: RouteNames.dashboard},
                          {
                            name: RouteNames.relocateLaterNavigationScreen,
                            params: {
                              item: response.data.request[0],
                              driver: response.data.request[0].driverId,
                            },
                          },
                          {
                            name: RouteNames.chatScreen,
                            params: {
                              quote: response.data.request[0],
                              refCollection: '/bookings/',
                              breakdownRequestId:
                                response.data.request[0].firebase_id,
                              relocateRequestId:
                                response.data.request[0].firebase_id,
                            },
                          },
                        ],
                      }),
                    );
                  } else {
                    if (response.data.request[0].status === 'Assigned') {
                      navigation.dispatch(
                        CommonActions.reset({
                          index: 2,
                          routes: [
                            {name: RouteNames.dashboard},
                            {name: RouteNames.myBookings},
                            {
                              name: RouteNames.relocateLaterRequestDetailScreen,
                              params: {item: response.data.request[0]},
                            },
                          ],
                        }),
                      );
                    } else {
                      navigation.dispatch(
                        CommonActions.reset({
                          index: 1,
                          routes: [
                            {name: RouteNames.dashboard},
                            {
                              name: RouteNames.relocateLaterNavigationScreen,
                              params: {
                                item: response.data.request[0],
                                driver: response.data.request[0].driverId,
                              },
                            },
                          ],
                        }),
                      );
                    }
                  }
                } else {
                  if (type == 'message') {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 3,
                        routes: [
                          {name: RouteNames.dashboard},
                          {name: RouteNames.myBookings},
                          {
                            name: RouteNames.relocateLaterRequestDetailScreen,
                            params: {item: response.data.request[0]},
                          },
                          {
                            name: RouteNames.chatScreen,
                            params: {
                              quote: response.data.request[0],
                              refCollection: '/bookings/',
                              breakdownRequestId:
                                response.data.request[0].firebase_id,
                              relocateRequestId:
                                response.data.request[0].firebase_id,
                            },
                          },
                        ],
                      }),
                    );
                  } else {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 2,
                        routes: [
                          {name: RouteNames.dashboard},
                          {name: RouteNames.myBookings},
                          {
                            name: RouteNames.relocateLaterRequestDetailScreen,
                            params: {item: response.data.request[0]},
                          },
                        ],
                      }),
                    );
                  }
                }
              }
            }
          })
          .catch(error => {});
      }
    }
  };
  const localNotification = notif => {
    let androidNofi = {
      body: notif.notification.body,
      title: notif.notification.title,
      subtitle: notif.data.resource_type,
      sound: 'default',
      resource_id: notif.data.resource_id,
    };
    Notifications.postLocalNotification(androidNofi);
  };
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const fadeIn = () => {
    // Will change fadeAnim value to 1 in 5 seconds
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    // Will change fadeAnim value to 0 in 3 seconds
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 2000,
      useNativeDriver: true,
    }).start();
  };
  useEffect(() => {
    fadeIn();
    setTimeout(() => {
      fadeOut();
    }, 3000);
  }, []);
  const startAnimation = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000, // Adjust duration as needed
      useNativeDriver: true,
    }).start();
  };
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const scaleIn = () => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    scaleIn();
  }, []);
  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Loader isLoading={isLoading} top={responsiveHeight(45)} />
      <Animated.Image
        source={AppImages.whiteLogo}
        style={[
          styles.logo,
          {
            opacity: fadeAnim,
            transform: [{scale: scaleAnim}],
            // transform: [
            //   {
            //     translateX: fadeAnim.interpolate({
            //       inputRange: [0, 1],
            //       outputRange: [-100, 100],
            //     }),
            //   },
            // ],
          },
        ]}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColor.defaultBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    alignSelf: 'center',
    height: height * 0.11,
    width: width * 0.7,
    resizeMode: 'contain',
  },
});

export default Splash;
