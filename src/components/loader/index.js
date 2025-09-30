import React, { Component } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { height } from '../../constants/Dimens';
import { AppColor } from '../../constants/Colors';
const Loader = ({ isLoading, top, left }) => {
    if (isLoading) return (
        <View style={[styles.loader, { top: top, left: left }]}>
            <ActivityIndicator size={"large"} color={AppColor.defaultBackground} />
        </View>
    )
    else return null
}

const styles = StyleSheet.create({
    loader: {
        position: "absolute",
        zIndex: 5555555,
        alignSelf: "center",
        backgroundColor: "rgba(0,0,0,0.6)",
        padding: 25,
        borderRadius: 10,
    },
});

export default Loader;
