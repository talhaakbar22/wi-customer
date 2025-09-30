import React, { Component } from 'react'
import { View, Text, TouchableOpacity, } from 'react-native'
import { Icon } from 'react-native-elements'
import styles from './styles'
import RouteNames from "../../constants/route-names"
const ChatHeader = ({ navigation, route, overRideBackButton }) => {
    const { isFromNotification, } = route.params;
    console.log(isFromNotification, 'gggg')
    const onBackButtonPress = () => {
        if (overRideBackButton) {
            isFromNotification != undefined ? navigation.replace(RouteNames.welcomeScreen) : navigation.goBack()
        } else {
            isFromNotification != undefined ? navigation.replace(RouteNames.welcomeScreen) : navigation.goBack()
        }
    }
    return (
        <View style={styles.headerView}>
            <TouchableOpacity style={styles.backIconContainer} onPress={onBackButtonPress} >
                <Icon type="entypo" size={20} color="#000" name="chevron-thin-left" />
            </TouchableOpacity>
            <Text style={styles.header}>Chat</Text>
            <Text style={styles.header}>{'     '}</Text>
        </View>
    );
}
export default ChatHeader