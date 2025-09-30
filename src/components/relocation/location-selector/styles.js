import { Dimensions, StyleSheet, Platform, } from "react-native";
const { height, width } = Dimensions.get("screen");
import { AppColor } from "../../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../../constants/fonts";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        zIndex: 100
    },
    button: {
        backgroundColor: AppColor.defaultBackground,
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10,
        marginTop: 30,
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
    background: {
        position: "absolute",
        width: width,
        backgroundColor: "#FFFFFF",
        paddingTop: "5%",
        flex: 1,
        bottom: 0,
        opacity: 5,
        zIndex: 9,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopColor: "#eeeeee",
        shadowColor: "#000000",
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 15.0,
        elevation: 1,
        paddingBottom: 40,
    },
    mainContainer: {
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
    },
    inputsInnerContainer: {
        flex: 1
    },
    pickupTitle: {
        marginLeft: 1,
        marginBottom: "1%"
    },
    locationIconsContainer: {
        flexDirection: "row",
        maxHeight: height * .10
    },
    currentLocationButton: {
        alignSelf: "center",
        paddingRight: 5
    },
    currentLocationInputText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        fontFamily: fonts.semibold,
        flex: 1,
        letterSpacing: 0.5,
    },
    inputsMainContainer: {
        flexDirection: "row",
        alignItems: "center",
        zIndex: 99,
    },
    greenLocationLine: {
        height: height * 0.1,
        width: 50,
        marginTop: 12,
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
    destinationText: {
        marginLeft: 1,
        marginTop: 15,
        marginBottom: "1%"
    },
    destinationTextInput: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        fontFamily: fonts.semibold,
        flex: 1,
        letterSpacing: 0.5,
    },
    destinationTextInputClearButton: {
        alignSelf: "center",
        paddingRight: 5,
        zIndex: 100,
        backgroundColor: "#0000"
    },
    nextButtonContainer: {
        width: width - 80,
        justifyContent: "center",
        alignItems: "center",
        height: 60
    },
    nextText: {
        fontFamily: fonts.bold,
        color: "#fff",
        fontSize: RFValue(14),
        alignSelf: 'center',
    },
    flatListContainer: {
        backgroundColor: "#0000",
        width: width,
        borderWidth: 0,
        borderColor: AppColor.defaultBackground,
        // height: 150
    },
    flatlistLoaderContainer: {
        marginTop: 10,
        backgroundColor: 'transparent',
        // height: 30,
        justifyContent: 'center',
        alignSelf: 'center'
    },
    flatlist: {
        width: width,
        marginTop: RFValue(20),
        // animated: "true",
        // offset: 1,
    },
    divider: {
        height: 0,
        width: width,
        backgroundColor: AppColor.defaultBackground,
        alignSelf: "center",
    },
    flatlistItemContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,1)",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderBottomColor: "rgba(0,0,0,.2)",
        borderBottomWidth: 1,
    },
    flatlistItemText: {
        letterSpacing: 0.5,
        color: "rgba(0,0,0,.8)",
        fontFamily: fonts.medium,
    },
    textInput: {
        borderBottomWidth: 1,
        borderBottomColor: AppColor.defaultBackground,
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.softsemibold,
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