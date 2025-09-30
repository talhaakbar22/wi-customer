import React, {Component} from 'react';
import {View, Text, Image} from 'react-native';
import {Icon} from 'react-native-elements';
import {RFValue} from 'react-native-responsive-fontsize';
import styles from './styles';
import ActionButtons from '../relocate-schedule/action-buttons';
import {AppColor} from '../../constants/Colors';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
const DriverDetailCard = ({
  driverDetails,
  onMessagePress,
  showActionButtons,
  unreadMessages,
  onCallButtonPress,
  showCallOption,
}) => {
  console.log(driverDetails?.rating?.currentRating.length);
  return (
    <View style={[styles.customerDetailsMainContainer]}>
      <View style={[styles.customerImageAndNameContainer]}>
        <Image
          source={{uri: driverDetails?.avatar}}
          style={styles.customerImage}
        />
        <View style={{}}>
          <Text style={[styles.driverNameText, {marginTop: 6}]}>
            {driverDetails?.firstName + ' ' + driverDetails?.surName}
          </Text>
          {/* driverDetails?.profile?.driver?.business?.businessName */}
          <Text style={styles.driverNameText}>
            {/* {driverDetails?.profile?.driver?.business?.businessName} */}
          </Text>
          <View style={[styles.customerDetailsContainer]}>
            {driverDetails?.rating?.currentRating ? (
              <View style={{flexDirection: 'row', marginTop: -8}}>
                <Text numberOfLines={1} style={styles.ratingText}>
                  {parseFloat(driverDetails?.rating?.currentRating).toFixed(1)}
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
            {/* <Icon type="entypo" name="star" size={responsiveFontSize(1.75)} color={AppColor.starSelectedColor} /> */}
            {/* <Text style={styles.additionalText}> */}
            {/* {parseFloat(driverDetails?.rating?.currentRating).toFixed(1) + ' '} */}
            {/* <Text style={[styles.additionalText, { fontSize: RFValue(8) }]}>
                                ({driverDetails?.rating?.numberOfRating}{driverDetails?.rating?.numberOfRating > 1 ? ' Reviews' : ' Review'})
                            </Text> */}
            {/* </Text> */}
          </View>
        </View>
      </View>
      {showActionButtons && (
        <ActionButtons
          unreadMessages={unreadMessages}
          onMessagePress={onMessagePress}
          onCallButtonPress={onCallButtonPress}
          showCallOption={driverDetails?.is_internal ? false : showCallOption}
        />
      )}
    </View>
  );
};
export default DriverDetailCard;
