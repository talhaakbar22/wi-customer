import React, { Component } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    Dimensions
} from "react-native";
import { AppColor } from "../../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../../constants/fonts";
const { height, width } = Dimensions.get("screen");
import { Icon } from "react-native-elements";
const ActionButtons = ({ unreadMessages, onMessagePress, onCallButtonPress,showCallOption }) => (
    <View
        style={{
            flexDirection: "row",
            // width: width,
            alignSelf: "center",
            // marginVertical: 10,
            // justifyContent: "space-around",
        }}
    >
        {showCallOption && <TouchableOpacity
            onPress={onCallButtonPress}
            style={{
                width: 50,
                // flexDirection: "row",
                borderRadius: 100,
                // borderWidth: 1,
                // borderColor: AppColor.defaultBackground,
                height: 50,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: AppColor.defaultBackground,
                marginRight: 10
            }}>
            <Icon type="font-awesome" name="phone" size={20} color="#fff" />
            {/* <Image
                source={require("../../../assets/phone.png")}
                style={{
                    width: RFValue(15),
                    height: RFValue(15),
                    // marginRight: 10,
                    resizeMode: "contain"
                }}
            /> */}
            {/* <Text
                style={{
                    color: AppColor.defaultBackground,
                    fontSize: RFValue(14),
                    fontFamily: fonts.bold,
                }}
            >
                Call customer
            </Text> */}
        </TouchableOpacity>}
        {/* Msg Btn */}
        <TouchableOpacity
            onPress={onMessagePress}
            style={{
                // width: width / 2.5,
                // borderRadius: 5,
                // borderWidth: 1,
                // flexDirection: "row",
                // borderRadius: 10,
                // borderColor: AppColor.defaultBackground,
                // height: 40,
                // justifyContent: "center",
                // alignItems: "center",
                width: 50,
                borderRadius: 100,
                height: 50,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: AppColor.defaultBackground
            }}
        >
            <Icon type="material-community" name="android-messages" size={20} color="#fff" />
            {/* <Image
                source={require("../../../assets/Message.png")} style={{ width: RFValue(15), height: RFValue(15), marginRight: 10, resizeMode: "contain" }}
            /> */}
            {/* <Text
                style={{
                    color: AppColor.defaultBackground,
                    fontFamily: fonts.bold,
                    fontSize: RFValue(14),
                }}
            >
                Message
            </Text> */}
            {
                unreadMessages !== 0 && unreadMessages !== '' && unreadMessages !== undefined && unreadMessages !== null && (
                    <View style={{ position: 'absolute', right: 5, top: 10, backgroundColor: 'red', paddingHorizontal: 5, borderRadius: 50 }} >
                        <Text style={{ color: 'white' }} >
                            {unreadMessages}
                        </Text>
                    </View>
                )
            }
        </TouchableOpacity>
    </View>
)
export default ActionButtons