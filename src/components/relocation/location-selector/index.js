import React from 'react';
import {
  Text,
  Image,
  View,
  TextInput,
  Platform,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
  Keyboard,
  SafeAreaView,
} from 'react-native';
import {AppImages} from '../../../assets/Images';
import {AppColor} from '../../../constants/Colors';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {getStatusBarHeight} from 'react-native-status-bar-height';
import styles from './styles';
import {height} from '../../../constants/Dimens';
const RelocationLocationSelector = ({
  onNext,
  moveToCurrentLocation,
  currentLocation,
  clearinput1,
  clearinput2,
  takeToLocation,
  takeToLocationUpdate,
  dropOffLocationCoordinates,
  pickupLocationCoordinates,
  autoFillListShow,
  autoFillLoading,
  PlacesList,
  setLocationText,
  focused,
  currentLocationUpdate,
  bottomSheetHeight,
}) => {
  const onCurrentLocationPress = () => {
    Keyboard.dismiss();
    moveToCurrentLocation();
  };
  return (
    <ImageBackground
      style={[
        styles.background,
        bottomSheetHeight && {
          height:
            Platform.OS == 'android'
              ? responsiveHeight(height > 850 ? 54 : 56)
              : responsiveHeight(100) - getStatusBarHeight(true),
          zIndex: 100,
        },
      ]}
      imageStyle={styles.mainContainer}
      source={AppImages.blurBackground}>
      <View style={styles.inputsMainContainer}>
        <Image
          tintColor="#0090FF"
          source={AppImages.greenLocationLine}
          style={styles.greenLocationLine}
          resizeMode={'contain'}
        />
        <View style={styles.inputsInnerContainer}>
          <Text style={[styles.listText, styles.pickupTitle]}>
            Pick up location
          </Text>
          <View style={styles.textInputContainer}>
            <TextInput
              padding={10}
              placeholder={'Enter current location'}
              placeholderTextColor={'rgba(0,0,0,.6)'}
              value={currentLocation}
              onChangeText={currentLocationUpdate}
              style={styles.currentLocationInputText}
              onFocus={() => {
                focused('1');
              }}
            />
            <View style={styles.locationIconsContainer}>
              <TouchableOpacity
                style={styles.currentLocationButton}
                onPress={onCurrentLocationPress}>
                <MaterialIcons
                  name="my-location"
                  color="#0090FF"
                  size={18}
                  style={{marginRight: 5}}
                />
              </TouchableOpacity>
              {currentLocation !== '' && currentLocation !== null && (
                <TouchableOpacity
                  style={styles.currentLocationButton}
                  onPress={clearinput1}>
                  <Entypo name="cross" size={24} color={'rgba(0,0,0,.6)'} />
                </TouchableOpacity>
              )}
            </View>
          </View>
          <Text style={[styles.listText, styles.destinationText]}>
            Drop off location
          </Text>
          <View style={styles.textInputContainer}>
            <TextInput
              padding={10}
              placeholder={'Enter destination address'}
              placeholderTextColor={'rgba(0,0,0,.6)'}
              value={takeToLocation}
              onChangeText={takeToLocationUpdate}
              style={styles.destinationTextInput}
              onFocus={() => {
                focused('2');
              }}
            />
            {takeToLocation !== undefined &&
              takeToLocation !== null &&
              takeToLocation !== '' && (
                <View style={{flexDirection: 'row'}}>
                  <TouchableOpacity
                    style={styles.destinationTextInputClearButton}
                    onPress={() => clearinput2()}>
                    <Entypo name="cross" size={24} color={'rgba(0,0,0,.6)'} />
                  </TouchableOpacity>
                </View>
              )}
          </View>
          {!bottomSheetHeight && (
            <View style={styles.nextButtonContainer}>
              <TouchableOpacity
                disabled={
                  pickupLocationCoordinates == null ||
                  dropOffLocationCoordinates == null
                    ? true
                    : false
                }
                style={[
                  styles.button,
                  {
                    backgroundColor:
                      pickupLocationCoordinates == null ||
                      dropOffLocationCoordinates == null
                        ? AppColor.buttonDisableColor
                        : AppColor.defaultBackground,
                    borderColor:
                      pickupLocationCoordinates == null ||
                      dropOffLocationCoordinates == null
                        ? AppColor.buttonDisableColor
                        : AppColor.defaultBackground,
                  },
                ]}
                onPress={onNext}>
                <Text style={styles.nextText}>Next</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
      {autoFillListShow && (
        <View style={styles.flatListContainer}>
          {autoFillLoading ? (
            <View style={styles.flatlistLoaderContainer}>
              <ActivityIndicator color={'green'} size={'large'} />
            </View>
          ) : (
            <FlatList
              scrollEnabled={true}
              keyboardShouldPersistTaps={'always'}
              style={styles.flatlist}
              data={PlacesList}
              keyExtractor={(item, index) => index}
              ItemSeparatorComponent={() => {
                return <View style={styles.divider} />;
              }}
              renderItem={({item}) => {
                return (
                  <TouchableOpacity
                    style={styles.flatlistItemContainer}
                    onPress={() => {
                      Keyboard.dismiss();
                      setLocationText(item.description);
                    }}>
                    <Entypo name={'location-pin'} size={22} color={'#0090FF'} />
                    <Text style={styles.flatlistItemText}>
                      {item.description}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          )}
        </View>
      )}
    </ImageBackground>
  );
};
export default RelocationLocationSelector;
