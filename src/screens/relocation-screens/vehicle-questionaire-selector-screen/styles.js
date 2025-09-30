import { Dimensions, StyleSheet, } from "react-native";
const { height, width } = Dimensions.get("screen");
import { AppColor } from "../../../constants/Colors";
import fonts from "../../../constants/fonts";
import { RFValue } from "react-native-responsive-fontsize";
import { headerBarMarginTop } from "../../../constants/Dimens";
import { responsiveFontSize } from 'react-native-responsive-dimensions'
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { verticalScale } from "react-native-size-matters";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    showMain: {
        position: "absolute",
        width: width,
        backgroundColor: "#fcfcfc",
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
        padding: 15,
        paddingBottom: 17,
    },

    loader: {
        position: "absolute",
        zIndex: 5555555,
        backgroundColor: "#eeee",
        padding: 25,
        borderRadius: 10,
        alignSelf: "center",
        marginTop: height * 0.45,
    },

    mainView: {
        // width: "67%",
        backgroundColor: "transparent",
        position: "absolute",
        justifyContent: "space-between",
        flexDirection: "row",
        marginTop: headerBarMarginTop,
    },
    text: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.medium,
        fontSize: RFValue(14),
    },
    dateandtiempickbuton: {
        width: width / 2,
        height: 40,
        justifyContent: "space-between",
        paddingHorizontal: 5,
        borderRadius: 5,
        marginVertical: 5,
        flexDirection: "row",
        alignItems: "center",
        borderColor: AppColor.hightlightColor,
        borderWidth: 1,
    },
    nextButton: {
        width: responsiveWidth(90),
        height: responsiveHeight(6),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        backgroundColor: AppColor.defaultBackground,
        marginVertical: 5,
        marginTop: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,

        elevation: 6,
    },
    buttonText: {
        fontFamily: fonts.bold,
        color: "#fff",
        fontSize: RFValue(14),
        alignSelf: 'center',
    },
    leftButton: {
        width: width / 2 - 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: AppColor.hightlightColor,
        marginVertical: 5,
        marginTop: 10,
    },
    rightButton: {
        width: width / 2 - 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        backgroundColor: AppColor.hightlightColor,
        borderWidth: 0,
        marginVertical: 5,
        marginTop: 10,
    },
    bottomSheetContainer: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        position: "absolute",
        bottom: 0,
        // height:  hp(48),
        width: width,
        padding: 15,
        // bottom: this.state.keyboardvisible ? this.state.bottom : 0
    },
    optionsContainer: {
        flexDirection: "row",
        backgroundColor: "#0000",
        marginTop: 10,
    },
    radioButtonContainer: {
        flexDirection: "row",
        height: verticalScale(50),
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0000"
    },
    radioButtonTitle: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
        color: AppColor.defaultBackground,
        marginLeft: 10
    },
    vehicleGetDataContainer: {
        height: 120,
        width: width - 40,
        marginVertical: 4
    },
    textInputContainer: {
        paddingVertical: 0,
        width: width / 2,
        textDecorationLine: "none",
        textDecorationColor: "#fff",
        color: "#0090FF",
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        borderBottomColor: AppColor.hightlightColor,
        borderBottomWidth: 1,
        height: 30,
    },
    buttonsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: width - 40,
        alignSelf: "center",
    }
});
export default styles