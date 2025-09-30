import { Dimensions, StyleSheet, Platform, } from "react-native";
import { AppColor } from "../../../constants/Colors";
const { height, width } = Dimensions.get("screen");
import { RFValue } from "react-native-responsive-fontsize";
import { STATUS_BAR_HEIGHT_ANDROID } from "../../../utils/dimens";
import fonts from "../../../constants/fonts";
import { scale } from 'react-native-size-matters'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { getStatusBarHeight } from "react-native-status-bar-height";
const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: "white",
        flex: 1,
    },
    scrollViewContainer: {
        height: height - getStatusBarHeight(),
        backgroundColor: AppColor.white,
        padding: 20
    },
    androidMargin: {
        // marginTop: Platform.OS === "android" ? STATUS_BAR_HEIGHT_ANDROID : 0,
    },
    loader: {
        position: "absolute",
        marginTop: height * 0.4,
        alignSelf: "center",
        zIndex: 555555,
    },
    headerText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(20),
        marginTop: 30,
        fontFamily: fonts.regular,
        alignSelf: 'center',
    },
    textView: {
        marginHorizontal: 2,
    },
    textStyle: {
        marginBottom: Platform.OS === "ios" ? -2 : -10,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
        marginTop: 13,
    },
    pickerOuter: {
        flexDirection: "row",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    pickerInner: {
        paddingTop: 10,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row"

    },
    callingCode: {
        alignSelf: "center",
        fontSize: 14,
        width: 50,
        marginTop: 10,
    },
    inputView: {
        flex: 1,
    },
    forgotView: {
        alignSelf: "flex-end",
        marginVertical: 15,
    },
    forgotText: {
        color: AppColor.defaultBackground,
    },
    buttonView: {
        marginVertical: 10,
    },
    createAccView: {
        marginBottom: 30,
        alignSelf: "center",
        marginVertical: 10,
        flexDirection: "row",
    },
    signupText: {
        color: AppColor.defaultBackground,
        fontWeight: "600",
    },
    inputText: {
        marginBottom: Platform.OS === "ios" ? 0 : -5,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
    },
    editInputText: {
        marginBottom: Platform.OS === "ios" ? 0 : -5,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
        marginHorizontal: "5%",
    },
    editInputOuter: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: "5%",
    },
    textInput: {
        borderBottomWidth: 1,

        paddingBottom: 0,
        borderBottomColor: AppColor.defaultBackground,
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.softsemibold,
    },
    toppMargin: {
        marginTop: height * 0.019,
    },

    getStarted: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        marginTop: Platform.OS === "ios" ? height * 0.03 : height * 0.01,
        fontFamily: fonts.softsemibold,
    },
    socialLoginView: {
        flexDirection: "row",
        justifyContent: Platform.OS === "android" ? 'space-around' :'space-between',
        marginBottom: responsiveHeight(1),
        width: responsiveWidth(90),
        marginTop: responsiveHeight(8),
    },
    socialLoginButtonContainer: {
        height: responsiveHeight(6),
        width: responsiveWidth(30),
        alignItems: 'center',
        margin: 2,
        flexDirection: 'row',
        borderRadius: 50,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
    },
    socialLoginIcon: {
        width: responsiveHeight(3),
        height: responsiveHeight(3),
        resizeMode: 'contain',
        marginRight: responsiveWidth(2)
    },
    socialLoginText: {
        color: '#475569',
        fontSize: responsiveFontSize(1.72),
        fontFamily: fonts.regular,
    },
    imgView: {
        height: height * 0.075,
        width: width * 0.2,
        marginHorizontal: width * .05,
        resizeMode: "contain"

    },
    signUpwithEmailText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        marginTop: Platform.OS === "ios" ? height * 0.01 : height * 0.01,
        fontFamily: fonts.softsemibold,
    },
    dividerMainContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: responsiveWidth(80),
        alignItems: 'center',
        alignSelf: 'center',
        marginVertical: responsiveHeight(2),
    },
    divider: {
        width: responsiveWidth(25),
    },
    dividerText: {
        fontSize: responsiveFontSize(1.5),
        color: 'grey',
        textAlign: 'center'
    },
    headerContainer: {
        marginTop: responsiveHeight(8),
    },
});
export default styles