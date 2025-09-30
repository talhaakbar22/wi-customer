import React, { Component } from 'react';
import { Text, TouchableOpacity, } from 'react-native';
import fonts from '../../constants/fonts';
const MediumButton = ({
    backgroundColor,
    height,
    justifyContent,
    marginTop,
    borderWidth,
    borderColor,
    marginBottom,
    width,
    onPress,
    textColor,
    fontSize,
    fontFamily,
    borderRadius,
    text,
    loading,
    textAlign,
}) => {
    return (
        <TouchableOpacity
            disabled={loading ? loading : false}
            style={{
                backgroundColor: backgroundColor,
                height: height,
                borderRadius: borderRadius,
                justifyContent: justifyContent,
                marginTop: marginTop,
                borderWidth: borderWidth,
                borderColor: borderColor,
                marginBottom: marginBottom,
                width: width,
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 2,
                },
                shadowOpacity: 0.45,
                shadowRadius: 3.84,

                elevation: 5,
            }}
            onPress={() => {
                onPress()
            }}
        >
            <Text
                style={{
                    color: textColor,
                    textAlign: textAlign,
                    fontSize: fontSize,
                    fontFamily: fontFamily,
                }}
            >
                {text}
            </Text>
        </TouchableOpacity>
    );
};

export default MediumButton