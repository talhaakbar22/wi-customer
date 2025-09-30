import { StyleSheet } from "react-native";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../constants/fonts";
import { AppColor } from "../../constants/Colors";
import { headerBarMarginTop, height } from "../../constants/Dimens";
import { getStatusBarHeight } from "react-native-status-bar-height";
const styles = StyleSheet.create({
    modal: {
        margin: 0,
        justifyContent: 'flex-end',
    },
    container: {
        // flex: 1,
        width: responsiveWidth(100),
        backgroundColor: AppColor.white,
        paddingTop: headerBarMarginTop,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.00,
        // alignSelf: "flex-end",
        // justifyContent: "flex-end",
        elevation: 24,
        borderTopWidth: 0,
        alignItems: "center",
        padding: 20,
        justifyContent: 'space-between',
        // borderTopRightRadius: 15,
        // borderTopLeftRadius: 15,
    },
    tipAmount: {
        color: "rgba(0,0,0,.7)",
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
        // paddingHorizontal: 50,
        textAlign: "center",
    },
    addCommentsMainContainer: {
        width: responsiveWidth(80),
        alignSelf: "center",
        marginTop: responsiveHeight(3),
        backgroundColor: AppColor.starUnselectedColor,
        borderRadius: 4,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textInputContainer: {
        // borderColor: AppColor.defaultBackground,
        // borderWidth: 1.2,
        textAlign: "left",
        // textAlignVertical: "top",
        fontFamily: fonts.regular,
        // marginTop: 1,
        color: AppColor.greyColor,
        paddingHorizontal: 10,
        // paddingTop: 10,
        width: responsiveWidth(55)
    },
    crossButtonContainer: {
        alignSelf: 'flex-end',
    },
    addTipMainContainer: {
        width: responsiveWidth(90)
    },
    tipButtonsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: responsiveWidth(70),
        height: responsiveWidth(12),
        alignSelf: 'center',
        marginVertical: responsiveHeight(2),
        alignItems: 'center',
        backgroundColor: AppColor.starUnselectedColor,
        borderRadius: 15,
    },
    buttonStyle: {
        backgroundColor: AppColor.defaultBackground,
        width: responsiveWidth(20),
        height: responsiveHeight(5.5),
        marginRight: responsiveWidth(0),
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: "center"
    },
    modalStyle: {
        margin: 0,
        justifyContent: "flex-end",
    },
});
export default styles