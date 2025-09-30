import { Dimensions, StyleSheet, } from "react-native";
const { height, width } = Dimensions.get("screen");
import { AppColor } from "../../../constants/Colors";
import fonts from "../../../constants/fonts";
import { RFValue } from "react-native-responsive-fontsize";
import { headerBarMarginTop } from "../../../constants/Dimens";
const styles = StyleSheet.create({
    map: {
        width: width,
        height: height * .5,
    },
    scrollViewContainer: { justifyContent: "flex-end", flex: 1 },
    showMain: {
        width: width,
        backgroundColor: "#fcfcfc",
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
    },
    loader: {
        position: "absolute",
        zIndex: 5555555,
        alignSelf: "center",
        marginTop: height * 0.45,
    },
    mainView: {
        width: "67%",
        backgroundColor: "transparent",
        justifyContent: "space-between",
        flexDirection: "row",
        position: "absolute",
        height: height * .12,
        // top: height * 0.03,
        top: headerBarMarginTop,
    },
    blacktext: {
        color: "rgba(0,0,0,.7)",
        fontFamily: fonts.medium,
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(16),
    },
    button: {
        backgroundColor: AppColor.defaultBackground,
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
        borderWidth: 2,
        borderColor: AppColor.defaultBackground,
        width: width - 40,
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
    box: {
        width: width / 6,
        height: 40,
        borderColor: AppColor.hightlightColor,
        borderWidth: 1.2,
        borderRadius: 5,
        justifyContent: "center",
        alignItems: "center",
    },
    modalStyle: {
        margin: 0,
        justifyContent: "flex-end",
    },
    buttonContainer: {
        flexDirection: "row",
        marginVertical: 20,
        width: width - 20,
        justifyContent: "space-evenly",
    },
    buttonLeft: {
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1.2,
        borderColor: AppColor.hightlightColor,
        elevation: 10,
        width: width / 2 - 40,
        height: 40,
        borderRadius: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
    },
    buttonRight: {
        backgroundColor: AppColor.hightlightColor,
        elevation: 10,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: AppColor.hightlightColor,
        width: width / 2 - 40,
        height: 40,
        borderRadius: 5,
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