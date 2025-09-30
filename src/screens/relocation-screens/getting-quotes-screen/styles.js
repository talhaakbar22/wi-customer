import { Dimensions, StyleSheet, } from "react-native";
import { AppColor } from "../../../constants/Colors";
const { height, width } = Dimensions.get("screen");
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../../constants/fonts";
import { headerBarMarginTop } from "../../../constants/Dimens";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
const styles = StyleSheet.create({
    map: {
        width: width,
    },
    timerGif: {
        width: responsiveWidth(12),
        height: responsiveWidth(12),
        resizeMode: "contain",
        alignSelf: 'center'
    },
    showMain: {
        position: "absolute",
        width: width,
        backgroundColor: "#F8F8FF",
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopColor: "#eeeeee",
        // shadowColor: "#000000",
        // shadowOffset: { width: 1, height: 1 },
        // shadowOpacity: 0.5,
        // shadowRadius: 15.0,
        // elevation: 1,
        bottom: 0,
        // opacity: 5,
        // alignItems: "center",
        // paddingBottom: 17,
    },
    loader: {
        position: "absolute",
        zIndex: 5555555,
        alignSelf: "center",
        padding: 40,
        backgroundColor: "#eeee",
        borderRadius: 10,
        marginTop: height * 0.45,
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
    button: {
        backgroundColor: AppColor.defaultBackground,
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
        marginBottom: 25,
        borderWidth: 2,
        borderColor: AppColor.defaultBackground,
        width: responsiveWidth(90),
        height: responsiveHeight(6),
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
    },
    infoImg: {
        height: responsiveWidth(12),
        width: responsiveWidth(14),
        resizeMode: "contain",
        alignSelf: 'center'
    },
    rideDetailsContainer2: {
        padding: 10,
        backgroundColor: '#CDE8D9',
        // width: responsiveWidth(100)
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        // borderRadius: 20,
        // marginVertical: 10,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    headerStatusContainer: {
        justifyContent: 'flex-end',
        flexDirection: 'row',
        // overflow: 'hidden'

    },
    text: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        marginTop: 8,
        alignSelf: 'center'
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
    },
    couponAppliedContainer: {
        backgroundColor: AppColor.white,
        width: responsiveWidth(100),
        paddingVertical: responsiveHeight(2),
        paddingHorizontal: responsiveWidth(5),
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        margin: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        marginTop: responsiveHeight(1)
    },
    couponCodeText: {
        color: AppColor.defaultBackground,
        fontFamily: fonts.bold,
        fontSize: responsiveFontSize(1.75),
        textAlignVertical: 'top',
    },
    couponCodeAppliedText: {
        color: AppColor.textColor,
        fontFamily: fonts.regular,
        fontSize: responsiveFontSize(1.75),
        textAlignVertical: 'top',
    },
    removeCodeText: {
        color: AppColor.globeRedColor,
        fontFamily: fonts.regular,
        fontSize: responsiveFontSize(1.65),
        textDecorationLine: 'underline',
        textAlignVertical: 'bottom',
    },
});
export default styles