import { StyleSheet, Dimensions, } from 'react-native'
import { RFValue } from "react-native-responsive-fontsize"
import { AppColor } from "../../../constants/Colors"
import fonts from "../../../constants/fonts"
const { height, width } = Dimensions.get("screen")

import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize
} from "react-native-responsive-dimensions"
const styles = StyleSheet.create({
    text: {
        color: AppColor.greyColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        height: responsiveHeight(3),
        textAlignVertical: 'center',
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        width: responsiveWidth(61)
    },
    Row: {
        flexDirection: "row",
        width: width - 40,
        height: responsiveHeight(8),
        alignSelf: "center",
        alignItems: "center",
    }
})
export default styles