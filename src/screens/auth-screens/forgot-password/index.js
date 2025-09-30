// Libraries
import React, { Component, useEffect, useRef, useState } from 'react';
import { View, Text, SafeAreaView, Dimensions, Alert, Platform } from 'react-native';
import { RFValue } from "react-native-responsive-fontsize";
import { ScrollView } from 'react-native-gesture-handler';
import Toast from 'react-native-easy-toast'
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { CodeField, Cursor, } from 'react-native-confirmation-code-field'
import { getHash, startOtpListener, removeListener } from 'react-native-otp-verify';
// Constants
import { AppColor } from '../../../constants/Colors'
const { height, width } = Dimensions.get('screen')
import { BASEURL, ENDPOINTS } from '../../../config/Config'
import { STATUS_BAR_HEIGHT_ANDROID } from '../../../utils/dimens';
import styles from './styles'
import RouteNames from '../../../constants/route-names';
// Helpers
import { axiosHandleError, validatePassword } from '../../../utils/helperFunctions';
// Components
import Button from "../../../components/button-custom";
import Header from "../../../components/header-bar";
import { CountryPickerInput, PasswordInput } from "../../../components/inputs-custom";
import Loader from '../../../components/loader';
import axios from 'axios';

const ForgotPasswordScreen = ({ navigation }) => {
    const toastRef = useRef()
    const [password, setPassword] = useState('')
    const [phoneNumber, setPhoneNumber] = useState('')
    const [loading, setLoading] = useState(false)
    const [buttonActive, setButtonActive] = useState(false)
    const [countryNameCode, setCountryNameCode] = useState('GB')
    const [callingCode, setCallingCode] = useState('+44')
    const [showPassword, setShowPassword] = useState(false)
    const [otp, setOtp] = useState('')
    const [secureTextEntry, setSecureTextEntry] = useState(true)
    const onCountrySelect = (value) => {
        setCountryNameCode(value.cca2)
        setCallingCode('+' + value.callingCode)
    }
    const onButtonPress = async () => {
        if (showPassword) {
            if (validatePassword(password) == false) {
                alert('Password must be at least 6 characters, containing at least one letter and one digit.')
            } else {
                try {
                    setLoading(true)
                    await axios.post(BASEURL + ENDPOINTS.FORGOT_PASS, {
                        phone: callingCode + phoneNumber,
                        otp,
                        password,
                        role: 'customer'
                    })
                    Alert.alert('Success', 'Your password has been successfully updated\nYou can now log in with your new password.', [{
                        text: 'Ok',
                        onPress: () => {
                            navigation.replace(RouteNames.welcomeScreen)
                        }
                    }])
                    setLoading(false)
                } catch (error) {
                    console.log(error)
                    setLoading(false)
                    axiosHandleError(error, 'An error occured while resetting your password\nPlease try again later')
                }
            }
        } else {
            try {
                setLoading(true)
                await axios.post(BASEURL + ENDPOINTS.SEND_OTP, {
                    phone: callingCode + phoneNumber,
                    role: 'customer'
                })
                toastRef.current.show('OTP Sent')
                setShowPassword(true)
                setButtonActive(false)
                setLoading(false)
            } catch (error) {
                setLoading(false)
                console.log(error)
                axiosHandleError(error, 'An error occured while getting your OTP\nPlease try again later')
            }
        }
    }
    useEffect(() => {
        if (Platform.OS == 'android') {
            getHash().then(hash => {
                // use this hash in the message.
            })
            startOtpListener(message => {
                // extract the otp using regex e.g. the below regex extracts 4 digit otp from message
                const otp = /(\d{4})/g.exec(message)[1];
                setOtp(otp)
            })
        }
        return () => {
            if (Platform.OS == 'android') {
                removeListener()
            }
        }
    }, [])
    useEffect(() => {
        if (showPassword) {
            if (validatePassword(password) == false && otp.length == 4)
                setButtonActive(false)
            else setButtonActive(true)
        } else {
            if (phoneNumber.length > 5) {
                setButtonActive(true)
            } else setButtonActive(false)
        }
    }, [password, otp, phoneNumber])
    return (
        <SafeAreaView style={styles.safeArea}>
            <Loader isLoading={loading} top={responsiveHeight(40)} />
            <ScrollView contentContainerStyle={styles.scrollViewContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} >
                <Header showBack={true} func={() => navigation.goBack()} />
                <Text style={styles.forgetPasswordText}>Reset Password</Text>
                <View style={styles.mainView}>
                    <View style={styles.entertextView}>
                        {showPassword ? (
                            <>
                                <View style={styles.nextTextView}>
                                    <View style={styles.root}>
                                        <CodeField
                                            value={otp}
                                            onChangeText={setOtp}
                                            cellCount={4}
                                            rootStyle={styles.codeFieldRoot}
                                            keyboardType="number-pad"
                                            textContentType="oneTimeCode"
                                            renderCell={({ index, symbol, isFocused }) => (
                                                <Text key={index} style={[styles.cell, isFocused && styles.focusCell]} >
                                                    {symbol || (isFocused ? <Cursor /> : null)}
                                                </Text>
                                            )}
                                        />
                                    </View>
                                </View>
                                <PasswordInput
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={secureTextEntry}
                                    onShowPasswordIconPress={() => setSecureTextEntry(!secureTextEntry)}
                                />
                            </>
                        ) : (
                            <CountryPickerInput
                                onSelect={onCountrySelect}
                                countryNameCode={countryNameCode}
                                callingCode={callingCode}
                                value={phoneNumber}
                                onChangeText={setPhoneNumber}
                            />
                        )
                        }
                    </View>
                </View>
                <View style={styles.innerButtonView}>
                    <Button
                        disabled={!buttonActive}
                        backgroundColor={buttonActive ? AppColor.defaultBackground : AppColor.buttonDisableColor}
                        height={height * 0.06}
                        borderRadius={20}
                        justifyContent='center'
                        onPress={onButtonPress}
                        borderColor={buttonActive ? AppColor.defaultBackground : AppColor.buttonDisableColor}
                        borderWidth={1}
                        text={showPassword ? "Reset" : "Next"}
                        textColor='white'
                        fontSize={RFValue(14)}
                    ></Button>
                </View>
                <Toast ref={toastRef} />
            </ScrollView>
        </SafeAreaView>
    )
}
export default ForgotPasswordScreen
