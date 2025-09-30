import { StyleSheet } from "react-native";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../constants/fonts";
import { AppColor } from "../../constants/Colors";
const styles = StyleSheet.create({
    container: {
        width: responsiveWidth(100),
        backgroundColor: AppColor.white,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.00,
        alignSelf: "flex-end",
        justifyContent: "flex-end",
        elevation: 24,
        borderTopWidth: 0,
        alignItems: "center",
        padding: 20,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
    },
    headerStyle: {
        color: "rgba(0,0,0,.7)",
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
        // paddingHorizontal: 50,
        textAlign: "center",
    },
    additionalText: {
        color: '#717171',
        fontSize: RFValue(12),
        fontFamily: fonts.regular,
    },
    imageStyle: {
        width: RFValue(80),
        margin: RFValue(10),
        borderRadius: RFValue(80),
        height: RFValue(80),
        borderWidth: 2,
        borderColor: AppColor.hightlightColor,
    },
    nameRatingContainer: {
        flexDirection: 'row',
        alignItems:'center'
    },
    addCommentsHeader: {
        color: "rgba(0,0,0,.7)",
        fontFamily: fonts.medium,
        marginBottom: responsiveHeight(1)
    },
    blueText: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(16),
        alignSelf: 'center',
    },
    customAmountText: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.regular,
        fontSize: RFValue(14),
        alignSelf: 'center',
    },
    ratingContainerStyle: {
        width: responsiveWidth(80),
        justifyContent: "center",
        marginBottom: 10
    },
    addCommentsMainContainer: {
        width: responsiveWidth(90),
        alignSelf: "center"
    },
    textInputContainer: {
        // borderColor: AppColor.defaultBackground,
        // borderWidth: 1.2,
        textAlign: "left",
        textAlignVertical: "top",
        fontFamily: fonts.regular,
        borderRadius: 4,
        marginTop: 1,
        color: AppColor.greyColor,
        minHeight: 70,
        padding: 10,
        // paddingTop: 10,
        backgroundColor: '#E8E8E8'
    },
    addTipMainContainer: {
        width: responsiveWidth(90)
    },
    tipButtonsContainer: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        width: responsiveWidth(55),
        alignSelf: 'center',
        marginVertical: responsiveHeight(1)
    },
    tipAmountBoxUnselected: {
        width: responsiveWidth(12),
        height: responsiveWidth(12),
        borderColor: AppColor.hightlightColor,
        borderWidth: 1.2,
        borderRadius: 5,
        justifyContent: "center",
        alignItems: "center",
    },
    tipAmountTextUnselected: {
        fontFamily: fonts.regular,
        fontSize: RFValue(15),
        color: AppColor.defaultBackground,
    },
    tipAmountBoxSelected: {
        width: responsiveWidth(12),
        height: responsiveWidth(12),
        borderColor: AppColor.hightlightColor,
        borderWidth: 1.2,
        borderRadius: 5,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: AppColor.defaultBackground,
    },
    tipAmountTextSelected: {
        fontFamily: fonts.regular,
        fontSize: RFValue(15),
        color: AppColor.white,
    },
    customKeyboardContainer: {
        backgroundColor: "#fff",
        padding: 15,
        justifyContent: "center",
        width: responsiveWidth(100),
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        alignItems: "center",
    },
    buttonContainer: {
        flexDirection: "row",
        marginVertical: 20,
        width: responsiveWidth(95),
        justifyContent: "space-evenly",
    },
    buttonLeft: {
        height: 50,
        width: responsiveWidth(40),
        backgroundColor: 'white',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonRight: {
        height: 50,
        width: responsiveWidth(40),
        backgroundColor: AppColor.defaultBackground,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    cancelButtonText: {
        color: '#575757',
        fontSize: RFValue(15),
        fontFamily: fonts.semibold,
    },
    nextButtonText: {
        color: 'white',
        fontSize: RFValue(15),
        fontFamily: fonts.semibold,
    },
    submitButton: {
        backgroundColor: AppColor.defaultBackground,
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
        borderWidth: 2,
        borderColor: AppColor.defaultBackground,
        width: responsiveWidth(90),
        height: 45,
        borderRadius: 50,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
    },
    submitButtonText: {
        color: AppColor.white,
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
        paddingHorizontal: 50,
        textAlign: "center",
    },
    modalStyle: {
        margin: 0,
        justifyContent: "flex-end",
    },
    loaderContainer: {
        height: 55,
    },
});
export default styles