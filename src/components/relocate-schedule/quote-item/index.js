import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Easing,
  Animated,
  TouchableOpacity,
  Pressable,
} from 'react-native';
// import { TouchableOpacity } from "react-native-gesture-handler";
import {RFValue} from 'react-native-responsive-fontsize';
import {AppColor} from '../../../constants/Colors';
import {width, height} from '../../../constants/Dimens';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {AppImages} from '../../../assets/Images';
import NotesTextCustom from '../../../components/notes-text';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Popover, {
  PopoverMode,
  PopoverPlacement,
} from 'react-native-popover-view';
import fonts from '../../../constants/fonts';
import getSymbolFromCurrency from 'currency-symbol-map';
import {UIActivityIndicator} from 'react-native-indicators';
import {scale, verticalScale} from 'react-native-size-matters';

import styles from './styles';
import moment from 'moment';
import {Icon} from 'react-native-elements';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import * as Animatable from 'react-native-animatable';
import {calculateDiscount} from '../../../utils/helperFunctions';
import {WINCHIT_FEE} from '../../../config/Config';
import CountDown from './timer';
const RelocateScheduleQuoteItem = ({
  item,
  driver,
  isLoading,
  index,
  onAccept,
  onExpired,
  onReject,
  couponDetails,
}) => {
  console.log('item inside relocateschedulequoteitem is', item);
  const [visible2, setVisible2] = useState(false);
  const [visible3, setVisible3] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const [bgColor, setBgColor] = useState(AppColor.defaultBackground);
  const [totalDuration, setTotalDuration] = useState(0);
  useEffect(() => {
    calculateTimerTime();

    return () => {
      setShowTimer(false);
    };
  }, []);

  const calculateTimerTime = () => {
    let date = moment();
    console.log(date, 'date');

    // Getting the current date-time
    // You can set your own date-time
    let expirydate = moment(item?.createdAt).add(8, 'hours');
    console.log(expirydate, 'expirydate');
    let diffr = moment.duration(moment(expirydate).diff(moment(date)));
    // Difference of the expiry date-time
    var hours = parseInt(diffr.asHours());
    var minutes = parseInt(diffr.minutes());
    var seconds = parseInt(diffr.seconds());

    // Converting in seconds
    var d = hours * 60 * 60 + minutes * 60 + seconds;

    // Settign up the duration of countdown
    setTotalDuration(d);
    setShowTimer(true);
  };
  const [expand, setExpand] = useState(false);
  const handleExpand = () => {
    setExpand(!expand);
  };
  const interNalDriver = true;
  return (
    <Animatable.View animation="bounceInDown" style={styles.quoteItemContainer}>
      <>
        <Pressable
          onPress={handleExpand}
          style={styles.customerDetailsMainContainer}>
          <View style={styles.customerImageAndNameContainer}>
            <Image
              source={{uri: driver?.avatar}}
              style={styles.customerImage}
            />
            <View>
              <Text
                style={[styles.driverNameText, {width: '100%'}]}
                numberOfLines={1}>
                {driver?.firstName + ' ' + driver?.surName}
              </Text>
              <View style={[styles.customerDetailsContainer]}>
                <Icon
                  type="entypo"
                  name="star"
                  size={responsiveFontSize(1.75)}
                  color={AppColor.starSelectedColor}
                />
                {driver?.rating?.currentRating ? (
                  <Text style={styles.additionalText}>
                    {parseFloat(driver?.rating?.currentRating).toFixed(1) + ' '}
                  </Text>
                ) : (
                  <Text style={styles.additionalText}>n/a</Text>
                )}
              </View>
            </View>
          </View>
          <View style={[styles.priceEtaContainer]}>
            {couponDetails ? (
              <View style={{}}>
                <Text style={styles.blueText}>
                  {getSymbolFromCurrency('GBP')}
                  {calculateDiscount(
                    item?.price,
                    couponDetails?.discount_type,
                    couponDetails?.discount_amount,
                  )}

                  <Text style={styles.gretTextLineCut}>
                    {getSymbolFromCurrency('GBP')}
                    {item?.price}
                  </Text>
                </Text>
                <View
                  style={[
                    styles.customerImageAndNameContainer,
                    // {backgroundColor: 'green'},
                  ]}>
                  <Text style={styles.blueText2}>
                    +{getSymbolFromCurrency('GBP')}
                    {WINCHIT_FEE}
                  </Text>
                  <Text style={[styles.additionalText, {marginLeft: 5}]}>
                    fee
                  </Text>
                </View>
              </View>
            ) : (
              <View style={{}}>
                <Text style={[styles.blueText]}>
                  {getSymbolFromCurrency('GBP')}
                  {item?.price}
                </Text>
                <View
                  style={[
                    styles.customerImageAndNameContainer,
                    {alignSelf: 'flex-end'},
                  ]}
                  numberOfLines={1}>
                  <Text style={styles.blueText2}>
                    +{getSymbolFromCurrency('GBP')}
                    {WINCHIT_FEE}
                  </Text>
                  <Text style={[styles.additionalText, {marginLeft: 5}]}>
                    fee
                  </Text>
                </View>
              </View>
            )}
          </View>
        </Pressable>
        <Pressable
          onPress={handleExpand}
          style={{
            width: 20,
            height: 20,

            bgColor: AppColor.defaultBackground,

            alignSelf: 'center',
          }}>
          {expand === false ? (
            <EvilIcons
              name="chevron-down"
              size={30}
              color={AppColor.defaultBackground}
            />
          ) : (
            <EvilIcons
              name="chevron-up"
              size={30}
              color={AppColor.defaultBackground}
            />
          )}
        </Pressable>
      </>
      {expand === true ? (
        <View>
          <View
            style={[
              styles.customerDetailsMainContainer,
              {marginTop: responsiveHeight(1)},
            ]}>
            <View style={{marginTop: responsiveWidth(6)}}>
              <Text
                style={[
                  styles.timeText,
                  {
                    maxWidth: responsiveWidth(45),
                    textAlign: 'left',
                    marginTop: 20,
                  },
                ]}>
                Proposed Pickup Time:
                <View
                  style={[
                    styles.customerDetailsMainContainer,
                    {paddingVertical: 5},
                  ]}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                    }}>
                    <Icon
                      type="material-community"
                      size={15}
                      color={AppColor.defaultBackground}
                      name="calendar-month-outline"
                    />
                    <Text style={[styles.timeTextDate]}>
                      {moment(item.proposed_new_time).format('ddd DD MMM')}
                      {','} {moment(item.proposed_new_time).format('hh:mm a')}
                    </Text>
                  </View>
                </View>
              </Text>
              <Text
                style={[
                  styles.timeText,
                  {
                    maxWidth: responsiveWidth(45),
                    textAlign: 'left',
                    marginTop: 2,
                  },
                ]}>
                Proposed Dropoff Time:
                <View
                  style={[
                    styles.customerDetailsMainContainer,
                    {paddingVertical: 5},
                  ]}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                    }}>
                    <Icon
                      type="material-community"
                      size={15}
                      color={AppColor.defaultBackground}
                      name="calendar-month-outline"
                    />
                    <Text style={[styles.timeTextDate]}>
                      {moment(item.proposed_drop_off_datetime).format(
                        'ddd DD MMM',
                      )}
                      {','}
                      {moment(item.proposed_drop_off_datetime).format(
                        'hh:mm a',
                      )}
                    </Text>
                  </View>
                </View>
              </Text>
            </View>

            <View
              style={[
                styles.customerDetailsMainContainer2,
                // {backgroundColor: 'red'},
              ]}>
              {driver?.is_internal ? (
                <View
                  style={{
                    backgroundColor: 'white',

                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    paddingRight: responsiveWidth(5),
                  }}>
                  <View
                    style={{
                      backgroundColor: '#F9D3D0',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderRadius: 10,
                      paddingHorizontal: 3,
                      marginLeft: -22,
                      flexDirection: 'row',
                    }}>
                    <Text
                      style={{
                        color: '#DF241D',
                        fontSize: RFValue(12),
                        fontFamily: fonts.regular,
                        maxWidth: responsiveWidth(60),
                        textAlign: 'center',
                        padding: responsiveWidth(1),
                        marginLeft: 2,
                      }}>
                      {'Live tracking not available'}
                    </Text>
                  </View>
                  <Popover
                    isVisible={visible3}
                    onRequestClose={() => setVisible3(false)}
                    from={
                      <TouchableOpacity
                        onPress={() => {
                          setVisible3(true);
                        }}
                        style={{
                          paddingHorizontal: verticalScale(1),
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Image
                          source={AppImages.info_i}
                          style={{
                            height: scale(14),
                            width: scale(14),
                            resizeMode: 'contain',
                            marginHorizontal: 2,
                          }}
                        />
                      </TouchableOpacity>
                    }>
                    <View>
                      <Text style={styles.popupText}>
                        Live tracking is not available with this driver. Once
                        you accept the quote, the driver will be at the pick up
                        location at the time agreed.
                      </Text>
                    </View>
                  </Popover>
                </View>
              ) : (
                <View
                  style={{
                    backgroundColor: 'white',
                    // backgroundColor: 'red',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    // marginRight: 2,
                  }}>
                  <View
                    style={{
                      backgroundColor: '#CDE8D9',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderRadius: 10,
                      paddingHorizontal: 3,
                      // marginLeft: 10,
                      flexDirection: 'row',
                    }}>
                    <Text
                      style={{
                        color: '#47B275',
                        fontSize: RFValue(12),
                        fontFamily: fonts.regular,
                        maxWidth: responsiveWidth(60),
                        textAlign: 'center',
                        padding: responsiveWidth(1),
                        marginLeft: 1,
                      }}>
                      {'Live tracking available'}
                    </Text>
                  </View>
                  <Popover
                    isVisible={visible3}
                    onRequestClose={() => setVisible3(false)}
                    from={
                      <TouchableOpacity
                        onPress={() => {
                          setVisible3(true);
                        }}
                        style={{
                          paddingHorizontal: verticalScale(1),
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Image
                          source={AppImages.info_i}
                          style={{
                            height: scale(14),
                            width: scale(14),
                            resizeMode: 'contain',
                            marginHorizontal: 1,
                          }}
                        />
                      </TouchableOpacity>
                    }>
                    <View>
                      <Text style={styles.popupText}>
                        You will be able to track the Winchit Driver in real
                        time.
                      </Text>
                    </View>
                  </Popover>
                </View>
              )}
              <View
                style={[
                  styles.customerImageAndNameContainer,
                  {
                    marginLeft: responsiveWidth(9),
                    width: '60%',
                  },
                ]}>
                <Text style={styles.timeText2}>{'Quote expiry'} </Text>
                <Popover
                  isVisible={visible2}
                  onRequestClose={() => setVisible2(false)}
                  from={
                    <TouchableOpacity
                      onPress={() => {
                        setVisible2(true);
                      }}
                      style={{
                        paddingHorizontal: verticalScale(1),
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Image
                        source={AppImages.info_i}
                        style={{
                          height: scale(14),
                          width: scale(14),
                          resizeMode: 'contain',
                        }}
                      />
                    </TouchableOpacity>
                  }>
                  <View>
                    <Text style={styles.popupText}>
                      This quote will expire after the countdown if you don't
                      respond.
                    </Text>
                  </View>
                </Popover>
              </View>
              <View
                style={[
                  styles.customerImageAndNameContainer,
                  {
                    // alignSelf: 'flex-end',
                    // paddingRight: 70,
                  },
                ]}>
                {showTimer && (
                  <CountDown
                    until={totalDuration}
                    //duration of countdown in seconds
                    timetoShow={['H', 'M', 'S']}
                    //formate to show
                    // onFinish={() => alert('finished')}
                    //on Finish call
                    onChange={da => {
                      if (da < 3600) {
                        setBgColor('red');
                      }
                    }}
                    onFinish={onExpired}
                    digitStyle={{backgroundColor: bgColor}}
                    digitTxtStyle={{color: '#fff'}}
                    separatorStyle={{color: '#717171', paddingHorizontal: 3}}
                    showSeparator={true}
                    //on Press call
                    size={13}
                  />
                )}
              </View>
            </View>
            {item?.notes && item?.notes != '' && item?.notes != ' ' && (
              <NotesTextCustom notes={item?.notes} />
            )}
          </View>
          {isLoading ? (
            <View style={styles.loader}>
              <UIActivityIndicator color={AppColor.defaultBackground} />
            </View>
          ) : (
            <View style={styles.buttonsContainer}>
              <TouchableOpacity onPress={onReject} style={styles.buttonLeft}>
                <Text style={styles.cancelButtonText}>Reject</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.buttonRight} onPress={onAccept}>
                <Text style={styles.nextButtonText}>Accept</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      ) : null}

      {/* {item?.notes && item?.notes != '' && item?.notes != ' ' && (
        <NotesTextCustom notes={item?.notes} />
      )} */}
      {/* {isLoading ? (
        <View style={styles.loader}>
          <UIActivityIndicator color={AppColor.defaultBackground} />
        </View>
      ) : (
        <View style={styles.buttonsContainer}>
          <TouchableOpacity onPress={onReject} style={styles.buttonLeft}>
            <Text style={styles.cancelButtonText}>Reject</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonRight} onPress={onAccept}>
            <Text style={styles.nextButtonText}>Accept</Text>
          </TouchableOpacity>
        </View>
      )} */}
    </Animatable.View>
  );
};

export default RelocateScheduleQuoteItem;
