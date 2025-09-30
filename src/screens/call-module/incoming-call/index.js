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
                {callAttended ? '00:01' : 'Incoming Call...'}
            </Text>
            <View style={styles.bottomSheet} >
                <TouchableOpacity style={styles.endCallButtonContainer} >
                    <Icon type='entypo' color={AppColor.white} name="cross" size={responsiveFontSize(5)} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.startCallButtonContainer} >
                    <Icon type='material-icon' color={AppColor.white} name="check" size={responsiveFontSize(5)} />
                </TouchableOpacity>
            </View>
        </View>
    );
}
export default OutGoingCall