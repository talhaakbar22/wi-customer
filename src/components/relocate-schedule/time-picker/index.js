import React, { Component } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { AppImages } from '../../../assets/Images';
import getSymbolFromCurrency from 'currency-symbol-map';
import { AppColor } from '../../../constants/Colors';
import { height, } from '../../../constants/Dimens'
import { RFValue } from 'react-native-responsive-fontsize';
import DatePicker from 'react-native-date-picker';
import Modal from 'react-native-modal'
import styles from './styles';
import fonts from '../../../constants/fonts';
const TimePickerRelocateSchedule = ({ pickerDate, minimumDate, onDateChange, onNextPress, onCancelPress }) => {
    return (
        <Modal isVisible={true} backdropOpacity={0.3} style={styles.modal}>
            <View style={styles.container} >
                <View style={styles.datePickerContainer}>
                    <Text style={styles.enterAmountHeader} numberOfLines={2}>
                        Propose Date & Time To Pickup
                    </Text>
                    <DatePicker
                        date={pickerDate}
                        minimumDate={minimumDate}
                        onDateChange={onDateChange}
                        textColor={AppColor.defaultBackground}
                        selectedItemTextColor={AppColor.defaultBackground}
                        format24={true}
                        hideIndicator={true}
                        itemTextSize={RFValue(23)}
                        selectedItemTextSize={RFValue(23)}
                        selectedItemTextFontFamily={fonts.medium}
                        style={styles.datePicker}
                    // minuteInterval={5}
                    />
                </View>
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity onPress={onCancelPress} style={styles.buttonLeft}>
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.buttonRight}
                        onPress={onNextPress}>
                        <Text style={styles.nextButtonText}>
                            Next
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )

};
export default TimePickerRelocateSchedule;
