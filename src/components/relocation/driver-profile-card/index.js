import React from 'react';
import {View, Text, StyleSheet, Dimensions, Image} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppImages} from '../../../assets/Images';
import {AppColor} from '../../../constants/Colors';
import fonts from '../../../constants/fonts';
const {height, width} = Dimensions.get('screen');
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import styles from './styles';
const DriverProfile = ({
  avatar = '',
  businessName = '',
  currentRating = '0',
  Name = '',
}) => {
  return (
    <View style={{height: responsiveHeight(13), justifyContent: 'center'}}>
      <View style={styles.Row}>
        <Image
          source={{uri: avatar}}
          style={{
            width: responsiveHeight(7),
            // borderWidth: 2,
            // borderColor: "rgba(0,0,0,.3)",
            height: responsiveHeight(7),
            borderRadius: responsiveHeight(40),
          }}
        />
        <View
          style={{marginLeft: responsiveWidth(3), justifyContent: 'center'}}>
          {businessName != undefined &&
            businessName != null &&
            businessName != '' && (
              <Text style={styles.hightlighttext} numberOfLines={1}>
                {businessName}
              </Text>
            )}
          <View style={{flexDirection: 'row'}}>
            <Text
              numberOfLines={1}
              ellipsizeMode={'tail'}
              style={{...styles.text, width: width / 2}}>
              {/* Driver:{" "} */}
              <Text style={styles.hightlighttext}>{Name}</Text>
            </Text>
            <Image
              source={AppImages.starRatingActive}
              style={{width: RFValue(15), marginRight: 5, height: RFValue(15)}}
            />
            <Text style={styles.hightlighttext}>
              {parseFloat(currentRating).toFixed(1)}
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          width: width,
          marginVertical: responsiveHeight(1),
          backgroundColor: '#ECECEC',
        }}>
        <Text style={{...styles.text, paddingLeft: 15}}>Driver progress</Text>
      </View>
    </View>
  );
};

export default DriverProfile;
