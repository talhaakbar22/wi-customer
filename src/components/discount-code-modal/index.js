import React, { Component, useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Keyboard, Platform } from 'react-native';
import { AirbnbRating } from 'react-native-ratings';
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Icon } from 'react-native-elements';
import styles from './styles';
import NumericKeyPad from '../numeric-key-pad';
import { UIActivityIndicator } from 'react-native-indicators';
import { AppColor } from '../../constants/Colors';
import { RFValue } from 'react-native-responsive-fontsize';
import Modal from 'react-native-modal'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Loader from '../loader';
// import Button from '../button-custom';
import { HelperText, Button } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { axiosHandleError } from '../../utils/helperFunctions';
import axios from 'axios';
import { BASEURL, ENDPOINTS } from '../../config/Config';
import AsyncStorage from '@react-native-async-storage/async-storage';
const DiscountCodeModal = ({
    discountCode,
    setDiscountCode,
    onClosePress,
    showError,
    onDiscountCodeApplied,
    setShowDiscountError,
}) => {
    const { token } = useSelector(state => state.userReducer)
    const [bottom, setBottom] = useState(0)
    const [isLoading, setIsLoading] = useState(false)
    const onApplyButtonPress = async () => {
        try {
            setShowDiscountError(false)
            setIsLoading(true)
            const { data } = await axios.post(BASEURL + ENDPOINTS.VALIDATE_DISCOUNT_CODE, { code: discountCode }, { headers: { Authorization: `Bearer ${token}` } })
            if (data?.status == false) {
                await AsyncStorage.removeItem('inUseCoupon')
                setIsLoading(false)
                setShowDiscountError(true)
            } else {
                await AsyncStorage.setItem('inUseCoupon', JSON.stringify(data?.coupon))
                setIsLoading(false)
                onClosePress()
                onDiscountCodeApplied(discountCode)
            }
        } catch (error) {
            setShowDiscountError(true)
            setIsLoading(false)
            axiosHandleError(error, 'An error occured while validating your discount code.\nPlease try again later')
        }
    }
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (data) => {
            setBottom(data.endCoordinates.height);
        })
        const keyboardDidHideListener = Keyboard.addListener('keyboardWillHide', () => {
            setBottom(0)
        })
        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        }
    }, [])
    return (
        <Modal isVisible={true} backdropOpacity={0.3} style={styles.modal} >
            <View style={[styles.container, { bottom: Platform.OS == 'android' ? 0 : bottom }]}>
                <TouchableOpacity style={styles.crossButtonContainer} onPress={onClosePress} >
                    <Icon type='ant-design' name='closecircleo' color={AppColor.greyColor} size={responsiveFontSize(3)} />
                </TouchableOpacity>
                <View>
                    <Text style={styles.tipAmount} >
                        Enter Discount Code
                    </Text>
                    <View style={styles.addCommentsMainContainer}>
                        <TextInput
                            numberOfLines={1}
                            multiline={false}
                            placeholderTextColor={"rgba(0,0,0,.6)"}
                            placeholder="Discount Code"
                            style={styles.textInputContainer}
                            value={discountCode}
                            onChangeText={setDiscountCode}
                            autoCapitalize="none"
                        />
                        <Button
                            style={styles.buttonStyle}
                            labelStyle={{ color: AppColor.white, alignSelf: "center", fontSize: responsiveFontSize(1.85), minHeight: responsiveHeight(2.7), textAlignVertical: 'center', margingVertical: "auto" }}
                            textColor={AppColor.white}
                            loading={isLoading}
                            disabled={isLoading || discountCode.length < 1}
                            onPress={onApplyButtonPress}
                            dark={false}
                        >
                            Apply
                        </Button>
                    </View>
                    <HelperText type="error" visible={showError}>
                        Invalid Discount Code
                    </HelperText>
                </View>
            </View>
        </Modal>
    );
}
export default DiscountCodeModal;
