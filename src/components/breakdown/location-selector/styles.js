import { StyleSheet, Platform, } from "react-native";
import { AppColor } from "../../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../../constants/fonts";
import { height, width } from "../../../constants/Dimens";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        zIndex: 99,
    },
    backgroundImageStyle: {
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
    },
    subContainer: {
        flexDirection: "row",
        alignItems: "center",
        // zIndex: 99,
    },
    locationStartToDropImage: {
        height: height * 0.1,
        width: 50,
        marginTop: 12,
    },
    pickupFromText: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        marginLeft: 15,
        letterSpacing: 0.5,
        marginLeft: 1,
        marginBottom: "1%"
    },
    locationInputText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        fontFamily: fonts.regular,
        flex: 1,
        letterSpacing: 0.5,
        padding: 10,
        width: responsiveWidth(60)
    },
    currentLocationButtonsContainer: {
        flexDirection: "row",
        marginHorizontal: 10,
        alignSelf: "center",
    },
    takeMeToText: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        marginLeft: 15,
        letterSpacing: 0.5,
        marginLeft: 1,
        marginTop: 15,
        marginBottom: "1%",
    },
    destinationTextInputContainer: {
        height: height * 0.059,
        width: width * 0.8,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: AppColor.defaultBackground,
        marginTop: 2,
        marginBottom: 15,
        overflow: "hidden",
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "white",
    },
    currentLocationIcon: { marginRight: 5, marginTop: 3 },
    crossIconContainer: { alignSelf: "center", paddingHorizontal: 10 },
    crossIcon: { marginLeft: 5, },
    listMainContainer: {
        backgroundColor: "#0000",
        width: width,
        borderWidth: 0,
        borderColor: AppColor.defaultBackground,
        height: 150
    },
    loaderContainer: {
        marginTop: 10,
    },
    flatListContainer: {
        width: width,
        animated: "true",
        offset: 1,
    },
    flatListDivider: {
        height: 0,
        width: width,
        backgroundColor: AppColor.defaultBackground,
        alignSelf: "center",
    },
    flatListItemContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,1)",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderBottomColor: "rgba(0,0,0,.2)",
        borderBottomWidth: 1,
    },
    flatListItemText: {
        letterSpacing: 0.5,
        color: "rgba(0,0,0,.8)",
        fontFamily: fonts.medium,
    },
    buttonMainContainer: {
        width: width,
        justifyContent: "center",
        alignItems: "center",
        height: 60
    },
    button: {
        backgroundColor: AppColor.defaultBackground,
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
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
    buttonText: {
        fontFamily: fonts.bold,
        color: "#fff",
        fontSize: RFValue(14),
        alignSelf: 'center',
    },
    background: {
        position: "absolute",
        width: width,
        backgroundColor: "#FFFFFF",
        bottom: 0,
        opacity: 5,
        // zIndex: 9,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopColor: "#eeeeee",
        shadowColor: "#000000",
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 15.0,
        elevation: 1,
    },

    textInputContainer: {
        height: height * 0.059,
        width: width * 0.8,
        borderRadius: 5,
        borderWidth: 1,
        backgroundColor: "white",
        borderColor: AppColor.defaultBackground,
        marginTop: 2,
        overflow: "visible",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    textInput: {
        borderBottomWidth: 1,
        borderBottomColor: AppColor.defaultBackground,
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.medium,
        marginLeft: Platform.OS === "ios" ? -1 : -5,
    },
    listText: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        marginLeft: 15,
        letterSpacing: 0.5,
    },
    item: {
        height: height * 0.052,
        backgroundColor: "white",
        flexDirection: "row",
        marginHorizontal: width * 0.08,
        marginTop: "4%",
    },
    verticalLine: {
        height: 0.5,
        // width: width,
        backgroundColor: "#C7C7CC",
        marginHorizontal: width * 0.08,
    },
});
export default styles  