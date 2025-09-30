import React, { Component } from 'react';
import { Text, TouchableOpacity, } from 'react-native';
import fonts from '../../constants/fonts';
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { Icon } from 'react-native-elements';
const Button = ({
    backgroundColor,
    height,
    alignSelf,
    justifyContent,
    marginTop,
    borderWidth,
    borderColor,
    marginBottom,
    marginHorizontal,
    width,
    elevation,
    onPress,
    disabled,
    textColor,
    fontSize,
    text,
    borderRadius,
    IconName
}) => {
    return (
        <TouchableOpacity
            style={{
                backgroundColor: backgroundColor,
                height: height,
                alignSelf: alignSelf,
                borderRadius: borderRadius ? borderRadius : height / 2,
                justifyContent: justifyContent,
                display: 'flex',
                flexDirection: 'row',
                marginTop: marginTop,
                borderWidth: borderWidth,
                borderColor: borderColor,
                marginBottom: marginBottom,
                marginHorizontal: marginHorizontal,
                width: width,
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 1,
                },
                shadowOpacity: 0.3,
                shadowRadius: 4.84,

                elevation: elevation ? 0 : 3,
            }}
            onPress={onPress}
            disabled={disabled}
        >
            {IconName && <MaterialIcons name={IconName} size={24} color={textColor} style={{
                color: textColor,
                alignSelf: 'center',
                marginRight: 10

            }} />}
            <Text
                style={{
                    color: textColor,
                    alignSelf: 'center',
                    fontSize: fontSize,
                    fontFamily: fonts.bold,
                    paddingLeft: 2
                }}
            >
                {text}
            </Text>
        </TouchableOpacity>
    )
}
export default Button