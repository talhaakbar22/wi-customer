import React, {Component, useState} from 'react';
import {View, Text, Image, Platform, Pressable} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppImages} from '../../assets/Images';
import {height, width} from '../../constants/Dimens';
import styles from './styles';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {AppColor} from '../../constants/Colors';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
const AllLocationsComponent = ({
  keyPickup,
  vehiclePickup,
  vehicleDropoff,
  isKeyAtPickupLocation,
  goingToLocation,
  allHighlighted,
  showDistance = false,
  item = null,
}) => {
  const screenHeight = responsiveHeight(100);
  const [isExpanded, setIsExpanded] = useState(true);
  return (
    <View style={styles.locationAllDataContainer}>
      <View style={styles.locationIconsMainContainer}>
        <Image
          source={
            isKeyAtPickupLocation !== 'No'
              ? goingToLocation == 'vehiclePickup' || allHighlighted
                ? AppImages.locationCarIconHighlight
                : AppImages.locationCarIcon
              : goingToLocation == 'keyPickup' || allHighlighted
              ? AppImages.locationKeyIconHighlight
              : AppImages.locationKeyIcon
          }
          style={styles.imageIconStyle}
        />
        <View style={styles.greySmallDot} />
        <View style={styles.greySmallDot} />

        {showDistance && isKeyAtPickupLocation == 'No' && (
          <>
            <View style={styles.greySmallDot} />

            <Text
              style={{
                // marginBottom: Platform.OS == 'ios' ? 0 : height * 0.01,
                color: '#FF7D49',
                fontSize: responsiveFontSize(1.6),
                width: width * 0.6,
                // textAlign: 'center',
                left: 30,
                position: 'absolute',
                top:
                  Platform.OS == 'android'
                    ? height * 0.04
                    : screenHeight < 700
                    ? height * 0.06
                    : height * 0.045,
              }}>
              Distance {Number(item?.distanceKeysToPickup).toFixed(2)} miles
            </Text>
            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
          </>
        )}
        {isKeyAtPickupLocation === 'No' && (
          <>
            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
            <Image
              source={
                goingToLocation == 'vehiclePickup' || allHighlighted
                  ? AppImages.locationCarIconHighlight
                  : AppImages.locationCarIcon
              }
              style={styles.imageIconStyle}
            />
            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
          </>
        )}

        <View style={styles.greySmallDot} />
        <View style={styles.greySmallDot} />

        {showDistance && (
          <>
            <View style={styles.greySmallDot} />

            <Text
              style={{
                // marginBottom: Platform.OS == 'ios' ? 0 : height * 0.01,
                color: '#FF7D49',
                fontSize: responsiveFontSize(1.6),
                width: width * 0.6,
                // textAlign: 'center',
                left: 30,
                position: 'absolute',
                top:
                  isKeyAtPickupLocation == 'No'
                    ? Platform.OS == 'android'
                      ? height * 0.132
                      : screenHeight < 700
                      ? height * 0.163
                      : height * 0.125
                    : Platform.OS == 'android'
                    ? height * 0.043
                    : screenHeight < 700
                    ? height * 0.055
                    : height * 0.04,
              }}>
              Distance {Number(item?.distancePickupToDropoff).toFixed(2)} miles
            </Text>

            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
            <View style={styles.greySmallDot} />
          </>
        )}
        {
          <Image
            source={
              goingToLocation == 'vehicleDropoff' || allHighlighted
                ? AppImages.locationDropoffIconHighlight
                : AppImages.locationDropoffIcon
            }
            style={styles.imageIconStyle}
          />
        }
      </View>
      <View style={styles.locationTextMainContainer}>
        {isKeyAtPickupLocation !== 'No' ? (
          <Text style={styles.addressText} numberOfLines={2}>
            {vehiclePickup}
          </Text>
        ) : (
          <Text style={styles.addressText} numberOfLines={2}>
            {keyPickup}
          </Text>
        )}
        {isKeyAtPickupLocation === 'No' && (
          <Text style={styles.addressText} numberOfLines={2}>
            {vehiclePickup}
          </Text>
        )}
        {
          <Text style={styles.addressText} numberOfLines={2}>
            {vehicleDropoff}
          </Text>
        }
      </View>
    </View>
  );
};

export default AllLocationsComponent;
