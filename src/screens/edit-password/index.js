// Libraries
import React, { useState, useRef } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions'
import { connect } from 'react-redux';
import Toast, { DURATION } from 'react-native-easy-toast'
import axios from 'axios'
// Constants
import styles from './styles';
import { AppColor } from '../../constants/Colors'
import { BASEURL, ENDPOINTS } from '../../config/Config';
// Helpers
import { axiosHandleError, validatePassword } from '../../utils/helperFunctions';
// Components
import HeaderTitle from "../../components/header-title";
import Button from '../../components/button-custom';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { PasswordInput } from '../../components/inputs-custom';
import Loader from '../../components/loader';
import { RFValue } from 'react-native-responsive-fontsize';

const EditPassword = (props) => {
    const toastRef = useRef()
    const [currentPassword, setCurrentPassword] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const config = {
        headers: {
            Authorization: `Bearer ${props.userdata.token}`
        }
    }
    const onUpdatePasswordPress = async () => {
        if (currentPassword == '') {
            Alert.alert('Error', 'Please enter your current password')
        } else if (password.length < 6) {
            Alert.alert('Error', 'Please enter new password with at least 6 characters')
        } else if (password != confirmPassword) {
            Alert.alert('Error', 'Your passwords do not match')
        } else if (validatePassword(password) == false) {
            Alert.alert('Error', 'Password must be at least 6 characters, containing at least one letter and one digit.')
        } else {
            setIsLoading(true)
            await axios.post(BASEURL + ENDPOINTS.UPDATE_PASSWORD, {
                oldPassword: currentPassword,
                newPassword: password
            }, config).then(response => {
                if (response.data) {
                    toastRef.current.show(response.data.message, DURATION.LENGTH_SHORT)
                    setCurrentPassword('')
                    setPassword('')
                    setConfirmPassword('')
                }
                setIsLoading(false)
            }).catch(error => {
                setIsLoading(false)
                if (error?.response?.status == 400) {
                    alert('Invalid Current Password')
                } else axiosHandleError(error, 'An error occured while changing password\nPlease try again later')
            })
        }
    }
    return (
        <ScrollView keyboardShouldPersistTaps="always" showsVerticalScrollIndicator={false} contentContainerStyle={{ height: responsiveHeight(95) - getStatusBarHeight(true), flexGrow: 1 }}>
            <View style={styles.container}>
                <Loader isLoading={isLoading} top={responsiveHeight(40)} />
                <HeaderTitle
                    title="Edit Password"
                    onPress={() => {
                        props.navigation.goBack();
                    }}
                />
                <PasswordInput
                    value={currentPassword}
                    onChangeText={setCurrentPassword}
                    secureTextEntry={!showCurrentPassword}
                    onShowPasswordIconPress={() => setShowCurrentPassword(!showCurrentPassword)}
                    placeholder="Current Password"
                />
                {/* <View
                    style={{
                        marginTop: 50,
                        marginHorizontal: '5%'
                    }}
                >
                    <Text style={styles.inputText}>Current Password</Text>
                    <TextInput
                        style={styles.textInput}
                        autoCapitalize={"none"}
                        keyboardType={"default"}
                        enablesReturnKeyAutomatically
                        returnKeyType={"done"}
                        secureTextEntry={true}
                        value={currentPassword}
                        onChangeText={setCurrentPassword}
                    ></TextInput>
                </View> */}
                <PasswordInput
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showNewPassword}
                    onShowPasswordIconPress={() => setShowNewPassword(!showNewPassword)}
                    placeholder="New Password"
                />
                {/* <View
                    style={{
                        marginTop: 20,
                        marginHorizontal: '5%'
                    }}
                >
                    <Text style={styles.inputText}>New Password</Text>
                    <TextInput
                        style={styles.textInput}
                        autoCapitalize={"none"}
                        keyboardType={"default"}
                        enablesReturnKeyAutomatically
                        returnKeyType={"done"}
                        secureTextEntry={true}
                        value={password}
                        onChangeText={setPassword}
                    ></TextInput>
                </View> */}
                <PasswordInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmNewPassword}
                    onShowPasswordIconPress={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                    placeholder="Confirm Password"
                />
                {/* <View
                    style={{
                        marginTop: 20,
                        marginHorizontal: '5%'
                    }}
                >
                    <Text style={styles.inputText}>Confirm New Password</Text>
                    <TextInput
                        style={styles.textInput}
                        autoCapitalize={"none"}
                        keyboardType={"default"}
                        enablesReturnKeyAutomatically
                        returnKeyType={"done"}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry={true}
                    ></TextInput>
                </View> */}
                <View style={{ position: 'absolute', bottom: 35, right: 0, left: 0 }} >
                    <Button
                        backgroundColor={AppColor.defaultBackground}
                        height={responsiveHeight(6)}
                        width={'80%'}
                        marginTop={20}
                        borderRadius={20}
                        justifyContent="center"
                        // marginTop={this.state.breakDownAcceptedView ? height * 0.12 : height * 0.12}
                        onPress={onUpdatePasswordPress}
                        text={'Update'}
                        textColor={'white'}
                        fontSize={RFValue(14)}
                        marginHorizontal={'10%'}
                    />
                </View>
                <Toast ref={toastRef} style={{ bottom: 78 }} />
            </View>
        </ScrollView>
    );
};
const mapStateToProps = (state) => {
    return {
        userdata: state.userReducer,
    }
}


export default connect(mapStateToProps)(EditPassword)
