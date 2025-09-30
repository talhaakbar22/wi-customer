import { StyleSheet, Dimensions} from 'react-native'
import fonts from '../../constants/fonts';
import { AppColor } from "../../constants/Colors";
const { height, width } = Dimensions.get("screen");

import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize
} from "react-native-responsive-dimensions"
const styles = StyleSheet.create({
    mainView: {
        width: width - 40,
        alignSelf: "center",
        paddingHorizontal: 15,
        marginHorizontal: 15,
        paddingVertical: 0,
        elevation: 20,
        backgroundColor: "#fff",
        borderRadius: 10,
        height: responsiveHeight(30),
        shadowColor: '#000',
        shadowOffset: {
            height: 0,
            width: 0
        },
        shadowOpacity: 0.3,
        shadowRadius: 2
    },
    RowView: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 5

    },
    textView: {
        marginLeft: 20,
        marginTop: 0,
        justifyContent: "space-between",
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontSize: responsiveFontSize(2),
        fontFamily: fonts.medium,
    },
    infoImg: {
        height: responsiveWidth(4),
        width: responsiveWidth(4),
        resizeMode: "contain",
    },
    text: {
        color: AppColor.greyColor,
        fontSize: responsiveFontSize(1.8),
        fontFamily: fonts.medium,
    },
})
export default styles