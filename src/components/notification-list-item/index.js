//import liraries
import React, {Component} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import axios from 'axios';
import {axiosHandleError} from '../../utils/helperFunctions';
import {AppImages} from '../../assets/Images';
import styles from './styles';
import {BASEURL, ENDPOINTS} from '../../config/Config';
import RouteNames from '../../constants/route-names';
import {CommonActions, useNavigation} from '@react-navigation/native';
import moment from 'moment/moment';
// create a component
const NotificationListItem = ({item, setIsLoading, token}) => {
  const navigation = useNavigation();
  const onPressItem = async () => {
    try {
      setIsLoading(true);
      const {data} = await axios.get(
        BASEURL + ENDPOINTS.SET_NOTIFICATION_TRUE + item?._id,
        {headers: {Authorization: `Bearer ${token}`}},
      );
      console.log('data>>>>>>>>', data);
      if (item?.resource_type == 'quote') {
        if (data.status == true) {
          if (
            data.request.status == 'Cancelled' ||
            data.request.status == 'Completed' ||
            data.request.status == 'Driver_Cancelled'
          ) {
            if (data.request.status == 'Completed') {
              if (data.request.feedbackByCustomer.rating != undefined) {
                let item = data.request;
                item['customer'] = data.customer;
                navigation.navigate(
                  RouteNames.relocateLaterRequestDetailScreen,
                  {item: item},
                );
                // alert('The winch was completed')
                // navigation.dispatch(CommonActions.reset({
                //     index: 0,
                //     routes: [{
                //         name: RouteNames.dashboard
                //     }]
                // }))
              } else {
                navigation.navigate(RouteNames.rateDriverScreen, {
                  quote:
                    data.request.requestType == 'breakdown' ||
                    data.request.requestType == 'RelocateNow'
                      ? data.quote
                      : data.request,
                  driver: data.driver,
                  requestId: data.request.firebase_id,
                  customerId: data.customer._id,
                  parentNode:
                    data.request.requestType == 'breakdown'
                      ? '/reviews'
                      : data.request.requestType == 'RelocateNow'
                      ? '/relocation_reviews'
                      : '/relocation_schedule',
                });
              }
            } else {
              let item = data.request;
              item['customer'] = data.customer;
              navigation.navigate(RouteNames.relocateLaterRequestDetailScreen, {
                item: item,
              });
              // alert('The winch was completed')
              // navigation.dispatch(CommonActions.reset({
              //     index: 0,
              //     routes: [{
              //         name: RouteNames.dashboard
              //     }]
              // }))
            }
          } else {
            if (data.request.requestType === 'breakdown') {
              if (
                data.request.status === 'Assigned' ||
                data.request.status === 'Arrived' ||
                data.request.status === 'driver_started' ||
                data.request.status === 'InProgress'
              ) {
                let nav_quote = {
                  quote: data.quote,
                };
                let myQuote = data.quote;
                myQuote['breakdownRequestId'] = data.request.firebase_id;
                navigation.navigate(RouteNames.breakdownNavigationScreen, {
                  quote: nav_quote,
                  item: myQuote,
                });
              } else {
                navigation.navigate('BreakDown', {
                  id: data.request.firebase_id,
                  obj: data.request,
                });
              }
            } else if (data.request.requestType === 'RelocateNow') {
              if (
                data.request.status === 'Assigned' ||
                data.request.status === 'Arrived' ||
                data.request.status === 'driver_started' ||
                data.request.status === 'InProgress' ||
                data.request.status === 'keysPickedUp'
              ) {
                navigation.navigate(RouteNames.relocateNowNavigationScreen, {
                  item: {
                    ...data.quote,
                    relocateRequestId: data.request.firebase_id,
                  },
                  driver: data.driver,
                  quote: data.quote,
                });
              } else {
                navigation.navigate(RouteNames.relocationGetQuotesScreen, {
                  request: data.request.firebase_id,
                  mongoDbId: data.request._id,
                });
              }
            } else if (data.request.requestType === 'RelocateScheduled') {
              if (
                data.request.status === 'Assigned' ||
                data.request.status === 'Arrived' ||
                data.request.status === 'driver_started' ||
                data.request.status === 'InProgress' ||
                data.request.status === 'keysPickedUp'
              ) {
                if (data.request.status == 'Assigned') {
                  let item = data.request;
                  item['driverId'] = data.driver;
                  navigation.navigate(
                    RouteNames.relocateLaterRequestDetailScreen,
                    {item: item},
                  );
                } else {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 1,
                      routes: [
                        {name: RouteNames.dashboard},
                        {
                          name: RouteNames.relocateLaterNavigationScreen,
                          params: {item: data.request, driver: data.driver},
                        },
                      ],
                    }),
                  );
                }
              } else {
                let item = data.request;
                item['customer'] = data.customer;
                navigation.navigate(
                  RouteNames.relocateLaterRequestDetailScreen,
                  {item: item},
                );
              }
              //     navigation.dispatch(
              //         CommonActions.reset({
              //             index: 2,
              //             routes: [
              //                 { name: RouteNames.dashboard },
              //                 { name: RouteNames.myBookings },
              //                 {
              //                     name: RouteNames.relocateLaterRequestDetailScreen,
              //                     params: { item: item },
              //                 },
              //             ],
              //         })
              //     );
              // }
            }
          }
        }
      } else {
        if (
          data.request[0].status == 'Expired' ||
          data.request[0].status == 'Completed' ||
          data.request[0].status == 'Cancelled' ||
          data.request[0].status == 'Driver_Cancelled'
        ) {
          if (data.request[0].status == 'Completed') {
            if (data.request[0].feedbackByCustomer.rating != undefined) {
              navigation.navigate(RouteNames.relocateLaterRequestDetailScreen, {
                item: data.request[0],
              });
            } else {
              navigation.navigate(RouteNames.rateDriverScreen, {
                // quote: data.request[0].requestType == 'breakdown' || data.request[0].requestType == 'RelocateNow' ? data.request[0].selectedQuoteId : data.request[0],
                quote:
                  data.request[0].requestType == 'breakdown'
                    ? data.request[0].selectedQuoteId
                    : data.request[0].requestType == 'RelocateNow'
                    ? {
                        ...data.request[0].selectedQuoteId,
                        relocateRequestId: data.request[0].firebase_id,
                      }
                    : data.request[0],
                // quote: data.request[0].selectedQuoteId,
                driver: data.request[0].driverId,
                requestId: data.request[0].firebase_id,
                customerId: data.request[0].customer._id,
                parentNode:
                  data.request[0].requestType == 'breakdown'
                    ? '/reviews'
                    : data.request[0].requestType == 'RelocateNow'
                    ? '/relocation_reviews'
                    : '/relocation_schedule',
              });
            }
          } else {
            navigation.navigate(RouteNames.relocateLaterRequestDetailScreen, {
              item: data.request[0],
            });
            // navigation.navigate(RouteNames.dashboard)
          }
        } else {
          if (data.request[0].requestType == 'breakdown') {
            if (
              data.request[0].status === 'Assigned' ||
              data.request[0].status === 'Arrived' ||
              data.request[0].status === 'driver_started' ||
              data.request[0].status === 'InProgress'
            ) {
              let nav_quote = {
                quote: data.request[0].selectedQuoteId,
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
                navigation.navigate(RouteNames.breakdownNavigationScreen, {
                  quote: nav_quote,
                  item: myQuote,
                });
              }
            } else {
              navigation.navigate('BreakDown', {
                id: data.request[0].firebase_id,
                obj: data.request[0],
              });
            }
            // let nav_quote = {
            //     quote: data.request[0].selectedQuoteId
            // }
            // let myQuote = data.request[0].selectedQuoteId
            // myQuote["breakdownRequestId"] = data.request[0].firebase_id
            // navigation.navigate(RouteNames.breakdownNavigationScreen, {
            //     quote: nav_quote,
            //     item: myQuote
            // });
          } else if (data.request[0].requestType == 'RelocateNow') {
            if (
              data.request[0].status === 'Assigned' ||
              data.request[0].status === 'Arrived' ||
              data.request[0].status === 'driver_started' ||
              data.request[0].status === 'InProgress' ||
              data.request[0].status === 'keysPickedUp'
            ) {
              let myQuote = data.request[0].selectedQuoteId;
              myQuote['relocateRequestId'] = data.request[0].firebase_id;
              if (item?.resource_type == 'message') {
                navigation.dispatch(
                  CommonActions.reset({
                    index: 1,
                    routes: [
                      {
                        name: RouteNames.relocateNowNavigationScreen,
                        params: {
                          item: myQuote,
                          driver: data.request[0].driverId,
                        },
                      },
                      {
                        name: RouteNames.chatScreen,
                        params: {
                          quote: myQuote,
                          refCollection: '/relocation_requests/',
                          breakdownRequestId: data.request[0].firebase_id,
                          relocateRequestId: data.request[0].firebase_id,
                        },
                      },
                    ],
                  }),
                );
              } else {
                navigation.navigate(RouteNames.relocateNowNavigationScreen, {
                  item: myQuote,
                  driver: data.request[0].driverId,
                });
              }
            } else {
              navigation.navigate(RouteNames.relocationGetQuotesScreen, {
                request: data.request[0],
                mongoDbId: data.request[0]._id,
              });
            }
          } else if (data.request[0].requestType == 'RelocateScheduled') {
            if (
              data.request[0].status === 'Assigned' ||
              data.request[0].status === 'Arrived' ||
              data.request[0].status === 'driver_started' ||
              data.request[0].status === 'InProgress' ||
              data.request[0].status === 'keysPickedUp'
            ) {
              if (item?.resource_type == 'message') {
                navigation.dispatch(
                  CommonActions.reset({
                    index: 1,
                    routes: [
                      {name: RouteNames.dashboard},
                      {
                        name: RouteNames.relocateLaterNavigationScreen,
                        params: {
                          item: data.request[0],
                          driver: data.request[0].driverId,
                        },
                      },
                      {
                        name: RouteNames.chatScreen,
                        params: {
                          quote: data.request[0],
                          refCollection: '/bookings/',
                          breakdownRequestId: data.request[0].firebase_id,
                          relocateRequestId: data.request[0].firebase_id,
                        },
                      },
                    ],
                  }),
                );
              } else {
                if (data.request[0].status === 'Assigned') {
                  navigation.navigate(
                    RouteNames.relocateLaterRequestDetailScreen,
                    {item: data.request[0]},
                  );
                  // navigation.dispatch(
                  //     CommonActions.reset({
                  //         index: 2,
                  //         routes: [
                  //             { name: RouteNames.dashboard },
                  //             { name: RouteNames.myBookings },
                  //             {
                  //                 name: RouteNames.relocateLaterRequestDetailScreen,
                  //                 params: { item: data.request[0] },
                  //             },
                  //         ],
                  //     })
                  // )
                } else {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 1,
                      routes: [
                        {name: RouteNames.dashboard},
                        {
                          name: RouteNames.relocateLaterNavigationScreen,
                          params: {
                            item: data.request[0],
                            driver: data.request[0].driverId,
                          },
                        },
                      ],
                    }),
                  );
                }
              }
            } else {
              if (item?.resource_type == 'message') {
                navigation.dispatch(
                  CommonActions.reset({
                    index: 3,
                    routes: [
                      {name: RouteNames.dashboard},
                      {name: RouteNames.myBookings},
                      {
                        name: RouteNames.relocateLaterRequestDetailScreen,
                        params: {item: data.request[0]},
                      },
                      {
                        name: RouteNames.chatScreen,
                        params: {
                          quote: data.request[0],
                          refCollection: '/bookings/',
                          breakdownRequestId: data.request[0].firebase_id,
                          relocateRequestId: data.request[0].firebase_id,
                        },
                      },
                    ],
                  }),
                );
              } else {
                navigation.navigate(
                  RouteNames.relocateLaterRequestDetailScreen,
                  {item: data.request[0]},
                );
                // navigation.dispatch(
                //     CommonActions.reset({
                //         index: 2,
                //         routes: [
                //             { name: RouteNames.dashboard },
                //             { name: RouteNames.myBookings },
                //             {
                //                 name: RouteNames.relocateLaterRequestDetailScreen,
                //                 params: { item: data.request[0] },
                //             },
                //         ],
                //     })
                // )
              }
            }
          }
        }
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      axiosHandleError(
        error,
        'An error occured while getting notification details\nPlease try again later',
      );
    }
  };
  return (
    <TouchableOpacity
      style={[
        styles.container,
        item.status == 'true' && {backgroundColor: '#ECECEC'},
      ]}
      onPress={onPressItem}>
      <View style={styles.imageContainer}>
        <Image
          source={
            item?.driver?.avatar
              ? {uri: item?.driver?.avatar}
              : AppImages.appLogoWhite
          }
          style={styles.image}
        />
        <Image
          source={
            item?.notification_type == 'NEW_QUOTE'
              ? AppImages.notifIconQuoteSend
              : item?.notification_type == 'RIDE_CANCELLED'
              ? AppImages.notifIconRequestCancelled
              : item?.notification_type == 'RIDE_CANCELLED'
              ? AppImages.notifIconRequestCancelled
              : item?.notification_type == 'RESCHEDULE_REQUEST_PENDING'
              ? AppImages.notifIconRequestReschedule
              : item?.notification_type == 'URGENT_NOTIFICATION_EEXPIRED' ||
                item?.notification_type == 'RIDE_TODAY'
              ? AppImages.notifIconRequestExpire
              : item?.notification_type == 'RESCHEDULE_REQUEST_ACCEPT'
              ? AppImages.notifIconRequestUpdated
              : item?.notification_type == 'DRIVER_STARTED' ||
                item?.notification_type == 'DRIVER_ARRIVED_AT_KEYPICKUP' ||
                item?.notification_type == 'DRIVER_ARRIVED'
              ? AppImages.notifIconRequestStarted
              : item?.notification_type == 'RIDE_COMPLETED'
              ? AppImages.notifIconRequestVehicleDropoff
              : item?.notification_type == 'DRIVER_KEYPICKEUP_KEYS'
              ? AppImages.notifIconRequestKeyPickup
              : item?.notification_type == 'Message_Notification'
              ? AppImages.notifIconRequestMessage
              : item?.notification_type == 'RIDE_EXPIRED'
              ? AppImages.notifIconRequestExpire
              : AppImages.logo
          }
          style={styles.notifIconTypeImage}
        />
      </View>
      <View>
        <View style={styles.nameTextContainer}>
          <Text style={styles.nameText} numberOfLines={3}>
            {item?.notif_string}
          </Text>
        </View>
        <Text style={styles.detailText}>
          {moment(item?.createdAt).fromNow()}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationListItem;
