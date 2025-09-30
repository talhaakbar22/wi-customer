import React, {useState, useRef} from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Easing,
  Animated,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppColor} from '../../constants/Colors';
import getSymbolFromCurrency from 'currency-symbol-map';
import {UIActivityIndicator} from 'react-native-indicators';
import {Icon} from 'react-native-elements';
import styles from './styles';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import * as Animatable from 'react-native-animatable';
import {returnProperEtaTime} from '../../utils/helperFunctions';
import {calculateDiscount} from '../../utils/helperFunctions';
import {WINCHIT_FEE} from '../../config/Config';
import moment from 'moment';
import {Popover} from 'react-native-popable';

import {verticalScale} from 'react-native-size-matters';
import {scale} from 'react-native-size-matters';
import {AppImages} from '../../assets/Images';

const CheckQuotesFlatListItem = ({
  item,
  driver,
  isLoading,
  index,
  onAccept,
  onReject,
  couponDetails,
}) => {
  console.log(
    '🚀 ~ file: index.js:15 ~ CheckQuotesFlatListItem ~ driver:',
    driver,
  );
  const [visible2, setVisible2] = useState(false);

  return (
    <Animatable.View animation="bounceInDown" style={styles.quoteItemContainer}>
      <View style={styles.customerDetailsMainContainer}>
        <View style={styles.customerImageAndNameContainer}>
          <Image source={{uri: driver?.avatar}} style={styles.customerImage} />
          <View>
            <Text style={styles.driverNameText}>
              {driver?.firstName + '' + driver?.surName}
            </Text>
            <View style={styles.customerDetailsContainer}>
              {driver?.rating?.currentRating ? (
                <View style={{flexDirection: 'row'}}>
                  <Icon
                    type="entypo"
                    name="star"
                    size={responsiveFontSize(1.75)}
                    color={AppColor.starSelectedColor}
                  />
                  <Text style={styles.additionalText}>
                    {parseFloat(driver?.rating?.currentRating).toFixed(1) + ' '}
                  </Text>
                </View>
              ) : (
                <View style={{flexDirection: 'row'}}>
                  <Icon
                    type="entypo"
                    name="star"
                    size={responsiveFontSize(1.75)}
                    color={AppColor.starSelectedColor}
                  />
                  <Text style={styles.additionalText}>n/a</Text>
                </View>
              )}
            </View>
          </View>
        </View>
        <View style={styles.priceEtaContainer}>
          {couponDetails ? (
            <>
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
              <View style={styles.customerImageAndNameContainer}>
                <Text style={styles.blueText2}>
                  +{getSymbolFromCurrency('GBP')}
                  {WINCHIT_FEE}
                </Text>
                <Text style={[styles.additionalText, {marginLeft: 5}]}>
                  fee
                </Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.blueText}>
                {getSymbolFromCurrency('GBP')}
                {item?.price}
                {''}
              </Text>
              <View style={styles.customerImageAndNameContainer}>
                <Text style={styles.blueText2}>
                  +{getSymbolFromCurrency('GBP')}
                  {WINCHIT_FEE}
                </Text>
                <Text style={[styles.additionalText, {marginLeft: 5}]}>
                  fee
                </Text>
              </View>
            </>
          )}
        </View>
      </View>

      <View
        style={[
          styles.customerDetailsMainContainer,
          {marginTop: responsiveHeight(1)},
        ]}>
        <Text
          style={[
            styles.timeText,
            {maxWidth: responsiveWidth(40), textAlign: 'left', marginTop: 20},
          ]}>
          Proposed Pickup Time:
          <View
            style={[styles.customerDetailsMainContainer, {paddingVertical: 5}]}>
            <View style={styles.customerImageAndNameContainer}>
              <Icon
                type="material-community"
                size={15}
                color={AppColor.defaultBackground}
                name="calendar-month-outline"
              />
              <Text style={[styles.timeText]}>
                {moment(item.proposed_new_time).format('ddd DD MMM')}
                {','} {moment(item.proposed_new_time).format('hh:mm a')}
              </Text>
            </View>
          </View>
        </Text>

        {driver?.is_internal ? (
          <>
            <View
              style={{
                flexDirection: 'row',
                backgroundColor: '#F9D3D0',
                marginBottom: 0,
                marginRight: 0,
                borderRadius: 10,
              }}>
              <Text style={styles.timeText3}>
                {'Live tracking not available'}
              </Text>
            </View>
            <TouchableOpacity
              style={{marginLeft: Platform.OS == 'ios' ? -10 : 3, marginTop: 0}}
              onPress={() => {
                setVisible2(!visible2);
              }}>
              <Image
                source={AppImages.info_i}
                style={{
                  height: scale(14),
                  width: scale(14),
                  resizeMode: 'contain',
                  // marginHorizontal: 3
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  zIndex: 10,
                  bottom: 10,
                  right: 3,
                  alignSelf: 'center',
                }}>
                <Popover
                  position="center"
                  caretPosition="right"
                  backgroundColor={'#f5f5f5'}
                  // numberOfLines={5}
                  onAction={() => {
                    setVisible2(false);
                  }}
                  visible={visible2}>
                  <Text style={[styles.timeText33]}>
                    Live tracking is not available with this driver. Once you
                    accept the quote, the driver will be at the pick up location
                    at the time agreed.{' '}
                  </Text>
                </Popover>
              </View>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View
              style={{
                flexDirection: 'row',
                backgroundColor: '#CDE8D9',
                marginBottom: 0,
                marginRight: 0,
                borderRadius: 10,
              }}>
              <Text style={styles.timeText2}>{'Live tracking available'}</Text>
            </View>
            <TouchableOpacity
              style={{marginLeft: 5, marginTop: 0}}
              onPress={() => {
                setVisible2(!visible2);
              }}>
              <Image
                source={AppImages.info_i}
                style={{
                  height: scale(14),
                  width: scale(14),
                  resizeMode: 'contain',
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  zIndex: 10,
                  bottom: 15,
                  right: 3,
                  alignSelf: 'center',
                }}>
                <Popover
                  position="top"
                  caretPosition="left"
                  backgroundColor={'#f5f5f5'}
                  numberOfLines={1}
                  onAction={() => {
                    setVisible2(false);
                  }}
                  visible={visible2}>
                  <Text style={[styles.timeText]}>
                    You will be able to track the Winchit Driver in real time.{' '}
                  </Text>
                </Popover>
              </View>
            </TouchableOpacity>
          </>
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
      {/* <View style={{
        flexDirection: 'row',
        // backgroundColor: '#e5e5e5',
        marginBottom: 0,
        marginVertical: 8,
        // padding: 2,
        borderRadius: 2,
      }}>
        <Image
          source={AppImages.info_i}
          style={{
            height: scale(14),
            width: scale(14),
            resizeMode: "contain",
            marginTop: 4,
          }}
        />
        <Text style={{ ...styles.timeText5, color: '#000' }}>
          {"We've got your back! Your payment is only sent to the driver once you're happy with the job completion and provide a 4-digit code."}
        </Text>

      </View> */}
    </Animatable.View>
  );
};
export default CheckQuotesFlatListItem;
