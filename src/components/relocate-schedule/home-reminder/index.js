import React, {useRef, useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, Pressable} from 'react-native';
import Carousel, {Pagination} from 'react-native-snap-carousel';
import {Icon} from 'react-native-elements';
import moment from 'moment';
import {AppColor} from '../../../constants/Colors';
import styles from './styles';
import fonts from '../../../constants/fonts';
import {useNavigation} from '@react-navigation/native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import RouteNames from '../../../constants/route-names';
import {RFValue} from 'react-native-responsive-fontsize';

const HomeReminder = ({showReminder, rideDetails, isRideGoingOn, onPress}) => {
  const navigation = useNavigation();
  const isCarousel = useRef();
  const [caraouselSelectedIndex, setCaraouselSelectedIndex] = useState(0);
  const checkRideTime = date => {
    const rideTimeStamp = new Date(date).getTime() - new Date().getTime();
    if (rideTimeStamp < 0) return 'time-passed';
    else {
      // const hours = rideTimeStamp / 3600000
      if (rideTimeStamp < 3600000) {
        return 'one-hour-left';
      } else return 'Winch-has-time';
    }
  };
  if (showReminder) {
    if (Array.isArray(rideDetails)) {
      return (
        <View style={styles.carouselMainContainer}>
          <Carousel
            // horizontal
            // showsHorizontalScrollIndicator={false}
            ref={isCarousel}
            layout="default"
            data={rideDetails}
            sliderWidth={responsiveWidth(95)}
            itemWidth={responsiveWidth(95)}
            // enableMomentum={true}
            containerCustomStyle={styles.flatListContainer}
            onSnapToItem={index => setCaraouselSelectedIndex(index)}
            keyExtractor={item => item?._id}
            renderItem={({item}) => {
              return (
                <Pressable
                  style={[
                    styles.flatListItemContainer,
                    checkRideTime(item?.dropoffDate) == 'one-hour-left' &&
                      styles.hourAwayContainer,
                    checkRideTime(item?.dropoffDate) == 'time-passed' &&
                      styles.timePassedContainer,
                  ]}
                  onPress={() => {
                    navigation.navigate(
                      RouteNames.relocateLaterRequestDetailScreen,
                      {
                        item: item,
                      },
                    );
                  }}>
                  <View style={styles.row}>
                    <Text style={styles.headerText}>Upcoming Winch</Text>
                    <Text style={styles.timeText}>
                      {moment(item?.dropoffDate).format('Do MMM')},{' '}
                      {moment(item?.dropoffDate).format('hh:mm A')}
                    </Text>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.customerDetailsContainer}>
                      <Text
                        style={[
                          styles.blueText,
                          styles.vehicleMakeAndModelText,
                        ]}
                        numberOfLines={1}>
                        {item?.vehicleMake?.substring(0, 16)}
                        {item?.vehicleMake?.length > 16 ? '...' : ''}
                      </Text>
                      <View style={styles.registrationDetailText}>
                        <Text
                          numberOfLines={1}
                          style={{
                            color: AppColor.white,
                            fontSize: RFValue(12),
                            fontFamily: fonts.medium,
                            fontWeight: 'bold',
                          }}>
                          {item?.vehicleRegistration
                            ?.substring(0, 9)
                            .toUpperCase()}
                        </Text>
                      </View>
                      <Icon
                        type="material-community"
                        name="car-side"
                        size={20}
                        color={AppColor.defaultBackground}
                      />
                    </View>
                    <View style={styles.customerDetailsContainer}>
                      <Icon
                        type="entypo"
                        name="location-pin"
                        size={20}
                        color={AppColor.defaultBackground}
                      />
                      <Text style={styles.locationText} numberOfLines={1}>
                        {item?.pickup?.address}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            }}
          />
          <Pagination
            dotsLength={rideDetails.length}
            activeDotIndex={caraouselSelectedIndex}
            carouselRef={isCarousel}
            dotStyle={styles.carouselPaginationDotStyle}
            dotContainerStyle={{marginHorizontal: 0.5}}
            containerStyle={styles.carouselPaginationContainer}
            inactiveDotOpacity={0.4}
            inactiveDotScale={0.6}
            tappableDots={true}
          />
        </View>
      );
    } else {
      return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
          <View style={styles.row}>
            <Text style={styles.headerText}>
              {isRideGoingOn ? 'Ongoing Winch' : 'Upcoming Winch'}
            </Text>
            <Text style={styles.timeText}>
              {moment(rideDetails?.dropoffDate).format('Do MMM')},{' '}
              {moment(rideDetails?.dropoffDate).format('hh:mm A')}
            </Text>
          </View>
          <View style={styles.row}>
            <View style={styles.customerDetailsContainer}>
              <Text
                style={[styles.blueText, styles.vehicleMakeAndModelText]}
                numberOfLines={1}>
                {rideDetails?.vehicleMake?.substring(0, 23)}
              </Text>
              <Text style={styles.registrationDetailText} numberOfLines={1}>
                {rideDetails?.vehicleRegistration
                  ?.substring(0, 6)
                  .toUpperCase()}
              </Text>
              <Icon
                type="material-community"
                name="car-side"
                size={20}
                color={AppColor.defaultBackground}
              />
            </View>
            <View style={styles.customerDetailsContainer}>
              <Icon
                type="entypo"
                name="location-pin"
                size={20}
                color={AppColor.defaultBackground}
              />
              <Text style={styles.locationText} numberOfLines={1}>
                {rideDetails?.pickup?.address}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      );
    }
  } else return null;
};
export default HomeReminder;
