import React, { Component, useState } from 'react'
import { View, Text, TouchableOpacity, } from 'react-native'
import { Icon } from 'react-native-elements';
import { Avatar } from 'react-native-paper';
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions';
import { AppImages } from '../../../assets/Images';
import { AppColor } from '../../../constants/Colors';
import styles from './styles';
const OutGoingCall = () => {
    const [callAttended, setCallAttended] = useState(false)
    return (
        <View style={styles.container}>
            <Text style={styles.nameText} >
                Driver Name
            </Text>
            <Avatar.Image
                source={AppImages.blueLogo}
                size={responsiveWidth(30)}
            />
            <Text style={styles.ringingText} >
                {callAttended ? '00:01' : 'Ringing...'}
            </Text>
            <View style={styles.bottomSheet} >
                <TouchableOpacity style={styles.micButtonContainer} >
                    <Icon type='font-awesome-5' color={AppColor.white} name="microphone-slash" size={responsiveFontSize(2.5)} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.endCallButtonContainer} >
                    <Icon type='material-icon' color={AppColor.white} name="call-end" size={responsiveFontSize(2.5)} />
                </TouchableOpacity>
            </View>
        </View>
    );
}
export default OutGoingCall