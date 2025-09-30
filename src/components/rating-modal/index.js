import React, {Component, useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, Image} from 'react-native';
import {AirbnbRating} from 'react-native-ratings';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Icon} from 'react-native-elements';
import styles from './styles';
import NumericKeyPad from '../numeric-key-pad';
import {UIActivityIndicator} from 'react-native-indicators';
import {AppColor} from '../../constants/Colors';
import {RFValue} from 'react-native-responsive-fontsize';
import Modal from 'react-native-modal';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import Loader from '../loader';
const RateDriverModal = ({
  driver,
  rating,
  onFinishRating,
  review,
  setReview,
  tipAmount,
  setTipAmount,
  isLoading,
  submitRating,
  customTipEnter,
}) => {
  const [showTipKeyboard, setShowTipKeyboard] = useState(false);
  const onModalButtonPress = () => {
    setShowTipKeyboard(false);
  };
  const renderkeyboard = () => {
    return (
      <Modal
        isVisible={true}
        backdropOpacity={0.3}
        style={styles.modalStyle}
        onBackButtonPress={onModalButtonPress}
        onBackdropPress={onModalButtonPress}>
        <View style={styles.customKeyboardContainer}>
          <Text style={styles.headerStyle}>Enter tip Amount</Text>
          <Text style={styles.blueText}>
            £{' '}
            {tipAmount == null || tipAmount == undefined || tipAmount == ''
              ? '0.00'
              : tipAmount}
          </Text>
          <NumericKeyPad onPress={d => customTipEnter(d)} />
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.buttonLeft}
              onPress={onModalButtonPress}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonRight}
              onPress={onModalButtonPress}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };
  const onChangeTip = text => {
    if (tipAmount == text) setTipAmount(null);
    else setTipAmount(text);
  };
  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.scrollViewContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="always">
      <View style={styles.container} cornerRadius={15} cardElevation={15}>
        <Loader isLoading={isLoading} top={responsiveHeight(40)} />
        {/* <Image style={styles.imageStyle} source={{ uri: driver.avatar, }} />
            <View style={styles.nameRatingContainer}>
                <Text style={styles.headerStyle}>
                    {driver.firstName} {driver.surName}
                </Text>
            </View> */}
        {/* <View style={styles.nameRatingContainer}>
                <Icon type='material-icon' name={"star"} size={responsiveFontSize(1.75)} color={AppColor.starSelectedColor} />
                <Text style={styles.additionalText}>
                    {parseFloat(driver.rating?.currentRating).toFixed(1) + ' '}
                </Text>
                <Text style={[styles.additionalText, { fontSize: RFValue(8), textAlignVertical: 'center' }]}>
                    ({driver?.rating?.numberOfRating}{driver?.rating?.numberOfRating > 1 ? ' Reviews' : ' Review'})
                </Text>
            </View> */}
        <View style={{marginTop: responsiveHeight(3)}}>
          <Text style={styles.headerStyle}>
            Winch Completed
            {/* Thanks for using WINCHIT */}
            {/* , please rate your driver. */}
          </Text>
          <Text style={styles.winchQuestion}>How was your Winch?</Text>
          <AirbnbRating
            count={5}
            showRating={true}
            reviews={[]}
            // reviews={['Terrible', 'Bad', 'Okay', 'Good', 'Great']}
            defaultRating={0}
            size={responsiveFontSize(3.5)}
            // reviewSize={responsiveFontSize(3.5)}
            reviewColor={AppColor.starSelectedColor}
            selectedColor={AppColor.starSelectedColor}
            unSelectedColor={AppColor.starUnselectedColor}
            value={rating}
            reviewSize={0}
            // style={{ marginHorizontal: 10 }}
            // ratingContainerStyle={{ marginHorizontal: 5, marginTop: 0 }}
            starContainerStyle={styles.ratingContainerStyle}
            onFinishRating={onFinishRating}
          />
          <View style={styles.addCommentsMainContainer}>
            <TextInput
              numberOfLines={7}
              multiline={true}
              placeholderTextColor={'rgba(0,0,0,.6)'}
              placeholder="Add Comments"
              style={styles.textInputContainer}
              value={review}
              onChangeText={setReview}
            />
          </View>
          <View style={styles.addTipMainContainer}>
            <Text style={styles.tipAmount}>
              {tipAmount == null || tipAmount == undefined || tipAmount == ''
                ? 'Add tip'
                : '£ ' + tipAmount}
            </Text>
            {/* <Text style={styles.blueText} >
                        £{tipAmount == null || tipAmount == undefined || tipAmount == "" ? "0.00" : tipAmount}
                    </Text> */}
            <View style={styles.tipButtonsContainer}>
              <TouchableOpacity
                style={
                  tipAmount == '1'
                    ? styles.tipAmountBoxSelected
                    : styles.tipAmountBoxUnselected
                }
                onPress={() => onChangeTip('1')}>
                <Text
                  style={
                    tipAmount == '1'
                      ? styles.tipAmountTextSelected
                      : styles.tipAmountTextUnselected
                  }>
                  £1
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={
                  tipAmount == '2'
                    ? styles.tipAmountBoxSelected
                    : styles.tipAmountBoxUnselected
                }
                onPress={() => onChangeTip('2')}>
                <Text
                  style={
                    tipAmount == '2'
                      ? styles.tipAmountTextSelected
                      : styles.tipAmountTextUnselected
                  }>
                  £2
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={
                  tipAmount == '5'
                    ? styles.tipAmountBoxSelected
                    : styles.tipAmountBoxUnselected
                }
                onPress={() => onChangeTip('5')}>
                <Text
                  style={
                    tipAmount == '5'
                      ? styles.tipAmountTextSelected
                      : styles.tipAmountTextUnselected
                  }>
                  £5
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={
                  tipAmount == '10'
                    ? styles.tipAmountBoxSelected
                    : styles.tipAmountBoxUnselected
                }
                onPress={() => onChangeTip('10')}>
                <Text
                  style={
                    tipAmount == '10'
                      ? styles.tipAmountTextSelected
                      : styles.tipAmountTextUnselected
                  }>
                  £10
                </Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => setShowTipKeyboard(true)}>
              <Text style={styles.customAmountText}>Enter Custom Amount</Text>
            </TouchableOpacity>
            {showTipKeyboard && renderkeyboard()}
          </View>
        </View>
        <TouchableOpacity
          disabled={isLoading}
          style={styles.submitButton}
          onPress={submitRating}>
          <Text style={styles.submitButtonText}>
            {tipAmount == null ? 'Submit' : 'Pay'}
          </Text>
        </TouchableOpacity>
        {/* {isLoading ? (
                <View style={styles.loaderContainer} >
                    <UIActivityIndicator color={AppColor.defaultBackground} />
                </View>
            ) : (
                <TouchableOpacity disabled={isLoading} style={styles.submitButton} onPress={submitRating} >
                    <Text style={styles.submitButtonText}>
                        {tipAmount == null ? 'Submit' : 'Pay'}
                    </Text>
                </TouchableOpacity>
            )} */}
      </View>
    </KeyboardAwareScrollView>
  );
};
export default RateDriverModal;
