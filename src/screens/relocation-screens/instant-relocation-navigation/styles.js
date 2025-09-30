import { Dimensions, StyleSheet, } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../../constants/fonts";
import { AppColor } from "../../../constants/Colors";
const { height, width } = Dimensions.get("screen");
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize
} from "react-native-responsive-dimensions"
import { headerBarMarginTop } from "../../../constants/Dimens";
const styles = StyleSheet.create({
    showMain: {
        width: width,
    },
    loader: {
        position: "absolute",
        zIndex: 5555555,
        alignSelf: "center",
        marginTop: height * 0.45,
        backgroundColor: "rgba(0,0,0,.8)",
        padding: 25,
        borderRadius: 10
    },
    mainView: {
        // height: 50,
        // width: "67%",
        backgroundColor: "transparent",
        position: "absolute",
        justifyContent: "space-between",
        flexDirection: "row",
        // marginTop: height * 0.03,
        marginTop: headerBarMarginTop,
    },
    Overlay: {
        flex: 1,
        width: width,
        height: responsiveHeight(92),
        opacity: 0.4,
        position: 'absolute',
        // alignContent:'center',
        alignItems: 'center',
        justifyContent: 'center',
        // top: 0,
        // bottom: 0,
        // left: 0,
        // right: 0,
        backgroundColor: AppColor.defaultBackground,
        // zIndex:

    },
    box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        width: width - 80,
        height: responsiveHeight(7),
        marginBottom: responsiveHeight(25),
        position: 'absolute',
        top: responsiveHeight(15),
        left: 38,
        borderRadius: 10
    },
    boxTextp: {
        color: "#717171",
        fontSize: responsiveFontSize(1.3),
        fontFamily: fonts.semibold,
        width: responsiveWidth(63),
        textAlign: 'left',
        marginLeft: 5
    },
    boxText: {
        color: "rgba(0,0,0,.8)",
        fontSize: responsiveFontSize(2.5),
        fontFamily: fonts.semibold,
    },
    text: {
        color: AppColor.greyColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
    },
    buttonCancel: {
        width: width - 40,
        borderRadius: 5,
        alignSelf: "center",
        borderRadius: 40,
        backgroundColor: AppColor.hightlightColor,
        height: responsiveHeight(5),
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
    },
});
export default styles