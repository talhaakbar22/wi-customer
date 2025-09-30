import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Avatar } from 'react-native-elements';
import { AppColor } from '../../constants/Colors';
import fonts from '../../constants/fonts';
import styles from './styles';
const TransactionHeader = ({ user, }) => {
    const { firstName, avatar } = user
    const balance = user?.wallet?.balance
    return (
        <View style={styles.mainView}>
            <View style={styles.customerNameDetailContainer}>
                <Avatar size={80} rounded source={{ uri: avatar, }} activeOpacity={0.7} containerStyle={styles.avatarContainer} />
                <View style={styles.nameContainer} >
                    <Text style={styles.helloText}>
                        Hello,
                    </Text>
                    <Text numberOfLines={1} ellipsizeMode={'middle'} style={styles.nameText}>
                        {firstName}
                    </Text>
                </View>
            </View>
            {/* <View>
                <Text style={styles.helloText}>
                    Your Balance
                </Text>
                <Text style={styles.balanceText}>
                    {balance && `£${parseFloat(balance).toFixed(0)}`}
                </Text>
            </View> */}
        </View>
    );
};

export default TransactionHeader;

