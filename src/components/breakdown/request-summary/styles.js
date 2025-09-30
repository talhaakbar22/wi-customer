import { StyleSheet, Dimensions, } from "react-native";
const { height, width } = Dimensions.get("screen");
import { AppColor } from "../../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
import { scale, verticalScale } from "react-native-size-matters";
import fonts from "../../../constants/fonts";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
const styles = StyleSheet.create({
    summaryBottomSheetContainer: {
        backgroundColor: '#F8F8FF',
        padding: responsiveWidth(5),
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        //height:height * .50,
        width: width,
        position: "absolute",
        bottom: 0
    },
    summaryDetailsContainer: {
        padding: responsiveWidth(5),
        backgroundColor: AppColor.white,
        borderRadius: 15,
        // marginBottom: responsiveHeight(1)
    },
    blackHeaderText: {
        color: 'black',
        fontFamily: fonts.regular,
        fontSize: responsiveFontSize(1.65),
    },
    timeText: {
        color: AppColor.textColor,
        fontSize: responsiveFontSize(1.75),
        width: responsiveWidth(40),
        // borderWidth: 1,
        // minHeight: 30,
        // textAlignVertical: 'center',
        fontFamily: fonts.bold,
        marginTop: responsiveHeight(0.5)
    },
    divider: {
        width: responsiveWidth(87.5),
        alignSelf: 'center',
        marginVertical: responsiveHeight(0.5),
    },
    detailsMainRowContainer: {
        width: responsiveWidth(90),
        marginTop: responsiveHeight(0.75),
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    detailsContainer: {
        width: responsiveWidth(45),
    },
    questionAnswerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: responsiveHeight(0.75)
    },
    iconImage: {
        height: responsiveWidth(6),
        width: responsiveWidth(6),
        marginHorizontal: 4,
        resizeMode: 'contain',
        // marginTop: -5,
    },
    mainView: {
        position: "absolute",
        width: width,
        // height: hp(50),
        padding: width * 0.03,
        backgroundColor: "#F9F9F9",
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopColor: "#eeeeee",
        shadowColor: "#000000",
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 15.0,
        elevation: 1,
        bottom: 0,
        opacity: 5,
        zIndex: 0,
    },
    locationView: {
        borderBottomColor: "#F1F1F5",
        borderBottomWidth: 2,
        paddingBottom: 10,
    },
    rowView: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    title: {
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        marginBottom: "2%",
        letterSpacing: 0.5,
    },
    bluetext: {
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        width: "48%",
        color: AppColor.defaultBackground,
        textAlign: "left",
        letterSpacing: 0.5,
    },
    row2: {
        flexDirection: "row",
        justifyContent: "space-between",
        // marginTop: 5
        borderBottomColor: "#F1F1F5",
        borderBottomWidth: 2,
        paddingTop: 13,
        paddingBottom: 10,
    },

    popupText: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        padding: scale(10),
        letterSpacing: 0.5
    },
    breakDownTypeContainer: {
        flexDirection: "row",
        marginTop: 10,
    },
    issueDetailContainer: {
        flexDirection: "row",
        alignSelf: "flex-end",
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: responsiveWidth(72.5),
        alignSelf: 'center',
    },
    steeringWheelTurnContainer: {
        flexDirection: "row",
        // height: verticalScale(55),
        alignItems: "center",
        // borderBottomColor: "#F1F1F5",
        // borderBottomWidth: 2,
    },
    steeringWheelTurnText: {
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
        letterSpacing: 0.5,
    },
    steeringWheelTurnAnswerText: {
        fontSize: responsiveFontSize(1.75),
        fontFamily: fonts.bold,
        // textAlign: "center",
        color: '#4E4E4E',
        letterSpacing: 0.5,
    },
    infoIconContainer: {
        height: responsiveHeight(5),
        paddingHorizontal: verticalScale(10),
        justifyContent: "center",
        alignItems: "center"
    },
    infoIcon: {
        height: 14,
        width: 14,
        resizeMode: "contain"
    },
    discountCodeTextContainer: {
        // marginTop: height * 0.01,
        alignSelf: 'center',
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
        // marginTop: responsiveHeight(1),
        marginLeft: -responsiveWidth(5),
        marginBottom: -responsiveHeight(2.5)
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
})
export default styles