// Libraries
import React, { Component } from 'react';
import { View, Text, SafeAreaView, Dimensions, Keyboard, Platform } from 'react-native';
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

export default class ForgotPass extends Component {
    constructor(props) {
        super(props);
        this.state = {
            password: '',
            phone_number: '',
            keyboardOpen: false,
            scrollHieght: height,
            loading: false,
            button: false,
            cca2: "GB",
            callingCode: "+44",
            showPassword: false,
            secureTextEntry: true,
            otp: '',
        };

        this.box1 = [];
    }
    componentDidMount() {
        if (Platform.OS == 'android') {
            getHash().then(hash => {
                // use this hash in the message.
            })

            startOtpListener(message => {
                // extract the otp using regex e.g. the below regex extracts 4 digit otp from message
                const otp = /(\d{4})/g.exec(message)[1];
                this.setState({ otp: otp })
            })
        }
        this.keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', this.updateKeyboard);
        this.keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', this.updateKeyboardHide);
        return () => {
            if (Platform.OS == 'android') {
                removeListener()
            }
        }

    }
    updateKeyboard = () => {
        this.setState({
            keyboardOpen: true
        })
    }
    updateKeyboardHide = () => {
        this.setState({
            scrollHieght: height,
            keyboardOpen: false
        })
    }
    sendOtp = () => {
        if (this.state.phone_number.length === 0) {
            return
        }
        this.setState({
            loading: true
        })

        if (this.state.showPassword) {
            if (validatePassword(this.state.password) == false) {
                alert('Password must be at least 6 characters, containing at least one letter and one digit.')
            } else {
                let data2 = {
                    "phone": this.state.callingCode + this.state.phone_number,
                    "otp": this.state.otp,
                    "password": this.state.password,
                    role: 'customer',
                }
                fetch(BASEURL + ENDPOINTS.FORGOT_PASS, {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data2)
                }).then((response) => {
                    if (response.status === 200) {
                        response.json().then((res) => {
                            this.setState({
                                loading: false,
                                showPassword: true,
                                button: false
                            })
                        })
                        this.toast.show('Password Updated Successfully', 1000, () => {
                            this.props.navigation.replace(RouteNames.welcomeScreen)
                        });
                    } else {
                        response.json().then((res) => {
                            this.setState({
                                loading: false
                            })
                            alert(res?.errors[0]?.msg)
                            // alert(res.errors)
                        })
                    }

                }).catch((error) => {
                    this.setState({
                        loading: false
                    })
                    axiosHandleError(error, 'An error occured while getting your OTP\nPlease try again later')
                    // alert(error)
                })
            }
        } else {
            let data = {
                "phone": this.state.callingCode + this.state.phone_number,
                role: 'customer',
            }
            fetch(BASEURL + ENDPOINTS.SEND_OTP, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }).then((response) => {
                if (response.status === 200) {
                    response.json().then((res) => {
                        this.setState({
                            loading: false,
                            showPassword: true,
                            button: false
                        })
                    })
                } else {
                    response.json().then((res) => {
                        this.setState({
                            loading: false
                        })
                        alert(res.errors[0].msg)
                    })
                }

            }).catch((error) => {
                this.setState({
                    loading: false
                })
                axiosHandleError(error, 'An error occured while getting your OTP\nPlease try again later')
            })
        }



    }
    checkButton = () => {
        if (this.state.password.length > 6 && this.state.otp.length == 4) {
            this.setState({
                button: true
            })
        } else {
            this.setState({
                button: false
            })
        }
    }
    render() {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={{
                    marginTop: STATUS_BAR_HEIGHT_ANDROID
                }}>
                    <Loader isLoading={this.state.loading} top={responsiveHeight(40)} />
                    <ScrollView
                        // style={ }
                        contentContainerStyle={{
                            marginHorizontal: width * 0.05,
                            height: this.state.scrollHieght,
                            // height: '22%',
                            backgroundColor: 'white'
                        }}
                        showsHorizontalScrollIndicator={false}
                        showsVerticalScrollIndicator={false}
                    >
                        <Header
                            showBack={true}
                            func={() => {
                                this.props.navigation.goBack()
                            }} />
                        <Text style={styles.forgetPasswordText}>Reset Password</Text>
                        <View style={styles.mainView}>
                            <View style={styles.entertextView}>
                                {/* <Text style={styles.passwordText}>
                                    {this.state.showPassword ? "Enter your otp and new password" : "Enter your Contact Number"}
                                </Text> */}
                                {this.state.showPassword ? (
                                    <>
                                        <View style={styles.nextTextView}>
                                            <View style={styles.root}>
                                                <CodeField
                                                    value={this.state.otp}
                                                    onChangeText={(value) => this.setState({ otp: value }, () => {
                                                        this.checkButton()
                                                        if (value.length == 4) {
                                                            Keyboard.dismiss()
                                                        }
                                                    })}
                                                    cellCount={4}
                                                    rootStyle={styles.codeFieldRoot}
                                                    keyboardType="number-pad"
                                                    textContentType="oneTimeCode"       // ios autofill stuff
                                                    autoComplete="sms-otp"              // android autofill stuff
                                                    renderCell={({ index, symbol, isFocused }) => (
                                                        <Text
                                                            key={index}
                                                            style={[styles.cell, isFocused && styles.focusCell]}
                                                        >
                                                            {symbol || (isFocused ? <Cursor /> : null)}
                                                        </Text>
                                                    )}
                                                />
                                            </View>
                                        </View>
                                        <PasswordInput
                                            value={this.state.password}
                                            onChangeText={value => this.setState({ password: value }, this.checkButton)}
                                            secureTextEntry={this.state.secureTextEntry}
                                            onShowPasswordIconPress={() => this.setState({ secureTextEntry: !this.state.secureTextEntry }, this.checkButton)}
                                        />
                                    </>
                                ) : (
                                    <CountryPickerInput
                                        onSelect={(value) => {
                                            this.setState({ cca2: value.cca2, callingCode: '+' + value.callingCode });
                                        }}
                                        countryNameCode={this.state.cca2}
                                        callingCode={this.state.callingCode}
                                        value={this.state.phone_number}
                                        onChangeText={(text) => {
                                            this.setState({
                                                phone_number: text
                                            }, () => {
                                                if (text.length > 0) {
                                                    this.setState({
                                                        button: true
                                                    })
                                                } else {
                                                    this.setState({
                                                        button: false
                                                    })
                                                }
                                            })
                                        }}
                                    />
                                )
                                }
                            </View>
                        </View>
                        <View style={styles.buttonView}>

                        </View>
                        <View style={styles.innerButtonView}>
                            <Button
                                disabled={!this.state.button}
                                backgroundColor={this.state.button ? AppColor.defaultBackground : AppColor.buttonDisableColor}
                                height={height * 0.06}
                                borderRadius={20}
                                justifyContent='center'
                                onPress={() => this.sendOtp()}
                                borderColor={this.state.button ? AppColor.defaultBackground : AppColor.buttonDisableColor}
                                borderWidth={1}
                                text={this.state.showPassword ? "Done" : "Next"}
                                textColor='white'
                                fontSize={RFValue(14)}
                            ></Button>
                        </View>
                        <Toast ref={(toast) => this.toast = toast} />
                    </ScrollView>
                </View>
            </SafeAreaView>
        );
    }
}

