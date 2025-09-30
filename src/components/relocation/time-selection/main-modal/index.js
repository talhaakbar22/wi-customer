//import liraries
import React, {useState, useEffect, Component} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  TouchableWithoutFeedback,
} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import Entypo from 'react-native-vector-icons/Entypo';
import {AppImages} from '../../../../assets/Images';
import {AppColor} from '../../../../constants/Colors';
import {width} from '../../../../constants/Dimens';
import RadioButton from '../../../radio-button-custom';
import styles from './styles';
import Geolocation from '@react-native-community/geolocation';
import {SetLocation} from '../../redux/actions/locationAction';
import {connect, useDispatch, useSelector} from 'react-redux';
import {setNowStatus} from '../../../../redux/actions/set-now-actions';
import axios from 'axios';
import {BASEURL, ENDPOINTS} from '../../../../config/Config';
import RouteNames from '../../../../constants/route-names';
import {CommonActions} from '@react-navigation/native';

// create a component
const TimeSelectorMainModal = ({
  navigation,
  onNowPress,
  location,
  onLaterPress,
  pickNow,
  onShowTimePress,
  selectedDate,
  selectedTime,
  eta,
  onNextButtonPress,
  userData,
}) => {
  const [allowBreakDown, setAllowBreakDown] = useState(false);
  const {nowStatus} = useSelector(state => state?.nowStatusReducer);
  const dispatch = useDispatch();

  const getNearbyDrivers = async () => {
    // setLoading(true)
    const config = {
      headers: {
        Authorization: `Bearer ${userData.token}`,
      },
    };
    await axios
      .post(
        BASEURL + ENDPOINTS.GET_NEARBY_DRIVERS,
        {
          location: {
            coordinates: [
              `${location.location.longitude}`,
              `${location.location.latitude}`,
            ],
          },
        },
        config,
      )
      .then(async response => {
        if (response.data && response.data?.length >= 1) {
          console.log(
            '🚀 ~ file: index.js:40 ~ getNearbyDrivers ~ response.data:',
            response.data,
          );
          dispatch(setNowStatus(false));
          onNowPress();
        } else {
          dispatch(setNowStatus(true));
          Alert.alert(
            'Coming Soon',
            'We don’t cover your area for instant requests at the moment. Please schedule a relocation request.',
            [
              {
                text: 'No',
                onPress: () =>
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [
                        {
                          name: RouteNames.dashboard,
                        },
                      ],
                    }),
                  ),
              },
              ,
              {
                text: 'Yes',
              },
            ],
          );
        }
      })
      .catch(error => {
        console.log(
          '🚀 ~ file: index.js:51 ~ getNearbyDrivers ~ error:',
          error,
        );
        // setLoading(false)
        Alert.alert('Error', JSON.stringify(error));
      });
  };

  return (
    <View style={styles.showMain} cornerRadius={15} cardElevation={15}>
      <Text style={styles.pickTimeHeader}>Pick up date and time</Text>
      <View style={styles.nowLaterButtonContainer}>
        {nowStatus ? (
          <View style={styles.radioButtonContainer}>
            <TouchableOpacity style={styles.container}></TouchableOpacity>
            <Text style={styles.radioButtonTitleText2}>Now</Text>
          </View>
        ) : (
          <TouchableOpacity
            onPress={getNearbyDrivers}
            style={styles.radioButtonContainer}>
            <RadioButton onPress={getNearbyDrivers} selected={pickNow} />
            <Text style={styles.radioButtonTitleText}>Now</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={onLaterPress}
          style={styles.radioButtonContainer}>
          <RadioButton onPress={onLaterPress} selected={!pickNow} />
          <Text style={styles.radioButtonTitleText}>Later</Text>
        </TouchableOpacity>
      </View>
      {!pickNow && (
        <TouchableOpacity
          onPress={onShowTimePress}
          style={[
            styles.dateTimePickerButton,
            {width: selectedDate !== null ? width / 2 + 20 : width / 2 - 30},
          ]}>
          <Text style={styles.hightlighttext}>
            {selectedDate !== null
              ? selectedDate + '  ' + selectedTime
              : 'Set date and time'}
          </Text>
          <Entypo
            name="edit"
            size={RFValue(14)}
            color={AppColor.hightlightColor}
          />
        </TouchableOpacity>
      )}
      <Text style={styles.dropoffHeader}>Estimated drop off time:</Text>
      <View style={styles.etaContainer}>
        <Text style={styles.hightlighttext}>
          {eta !== null ? eta : '--:--'}
        </Text>
        {eta !== null && (
          <View style={styles.etaContainer}>
            <Text style={styles.poweredByText}>powerd by</Text>
            <Image source={AppImages.google} style={styles.googleImage} />
          </View>
        )}
      </View>
      <TouchableOpacity
        disabled={selectedTime !== null ? false : true}
        onPress={onNextButtonPress}
        style={[
          styles.nextButton,
          {
            backgroundColor:
              selectedTime !== null
                ? AppColor.defaultBackground
                : AppColor.buttonDisableColor,
          },
        ]}>
        <Text style={styles.nextButtonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
};

const mapStateToProps = state => {
  return {
    userData: state.userReducer,
    vehicles: state.vechileReducer,
    location: state.locationReducer,
  };
};
const actions = {};
export default connect(mapStateToProps, actions)(TimeSelectorMainModal);
