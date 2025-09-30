import React, { Component } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from 'react-native-elements';
import { AppColor } from '../../constants/Colors';
const MyLocationIcon = ({ onPress, containerStyle }) => {
    return (
        <TouchableOpacity style={[styles.container, containerStyle]} onPress={onPress} >
            <Icon name='my-location' size={20} color={'grey'} />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 40,
        width: 40,
        borderRadius: 5,
        backgroundColor: 'rgba(255,255,255,255)',
        alignItems: 'center',
        justifyContent: 'center',
        // opacity: 1
    },
});
export default MyLocationIcon;