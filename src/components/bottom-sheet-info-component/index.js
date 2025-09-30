import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import getSymbolFromCurrency from 'currency-symbol-map';
import {Popover} from 'react-native-popable';
const {height, width} = Dimensions.get('screen');
import fonts from '../../constants/fonts';
// customer Imports
import {AppImages} from '../../assets/Images';
import {AppColor} from '../../constants/Colors';
import ActionButtons from '../ride-navigation-action-buttons';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

import styles from './styles';
const InfoComponent = ({
  title,
  status,
  onPress,
  arrival_time,
  Required_ETA = '0 mins',
  driverlocation,
  quote,
  relocationRequest,
  relocateRequestId,
  navigation,
  destinationAddesss,
  unreadMessages,
  onMessageButtonPress,
}) => {
  const [tooltip, setTooltip] = useState(false);
  console.log('quote inside info component', quote);
  const getdatandtime = date => {
    let date2 = new Date(date);
    let hours = date2.getHours();
    let minutes = date2.getMinutes();
    return `${hours} : ${minutes}`;
  };

  return (
    <View style={styles.mainView}>
      <Text style={styles.hightlighttext}>{title}</Text>
      <View style={styles.RowView}>
        <Image
          source={AppImages.greenLocationLine}
          resizeMethod={'scale'}
          resizeMode={'contain'}
          style={{
            width: 15,
            maxHeight: 60,
          }}
        />
        <View style={styles.textView}>
          <Text
            numberOfLines={2}
            ellipsizeMode={'clip'}
            style={{
              ...styles.hightlighttext,
              marginBottom: responsiveHeight(1),
            }}>
            {driverlocation}
          </Text>
          <Text
            numberOfLines={2}
            ellipsizeMode={'clip'}
            style={styles.hightlighttext}>
            {destinationAddesss}
          </Text>
        </View>
      </View>
      {status === 'Completed' ? (
        <Text style={styles.text}>
          Arrival Time:{'   '}
          <Text style={styles.hightlighttext}>
            {getdatandtime(arrival_time)}
          </Text>
        </Text>
      ) : (
        <Text style={styles.text}>
          ETA:{'   '}
          <Text style={styles.hightlighttext}>{Required_ETA}</Text>
        </Text>
      )}
      <View style={styles.RowView}>
        <Text style={styles.text}>
          Customer PIN: {'   '}
          <Text
            style={{
              fontFamily: fonts.bold,
              fontSize: responsiveFontSize(1.8),
              color: AppColor.hightlightColor,
            }}>
            {relocationRequest.pin}
          </Text>
        </Text>
        <TouchableOpacity
          style={{marginLeft: 10}}
          onPress={() => {
            setTooltip(!tooltip);
          }}>
          <Image source={AppImages.info_i} style={styles.infoImg} />
          <View
            style={{
              position: 'absolute',
              zIndex: 10,
              bottom: 10,
              alignSelf: 'center',
            }}>
            <Popover
              position="top"
              onAction={() => {
                setTooltip(false);
              }}
              visible={tooltip}>
              Customer PIN Please provide PIN to driver once job is complete
            </Popover>
          </View>
        </TouchableOpacity>
      </View>
      {status == 'Completed' && (
        <View>
          <Text style={styles.text}>
            Amount paid: {'   '}
            <Text
              style={{
                fontFamily: fonts.bold,
                fontSize: responsiveFontSize(1.8),
                color: AppColor.hightlightColor,
              }}>
              {getSymbolFromCurrency('GBP')} {quote?.price}
            </Text>
          </Text>
        </View>
      )}
      <ActionButtons
        unreadMessages={unreadMessages}
        onPress={onMessageButtonPress}
      />
    </View>
  );
};

export default InfoComponent;
