import { Dimensions, StyleSheet, } from "react-native";
const { height, width } = Dimensions.get("window");
import { AppColor } from "../../../constants/Colors";
import fonts from "../../../constants/fonts";
import { RFValue } from "react-native-responsive-fontsize";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { headerBarMarginTop } from "../../../constants/Dimens";

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    markerView: {
        backgroundColor: "white",
        height: height * 0.05,
        width: height * 0.20,
        borderRadius: 5,
        paddingHorizontal: 5,
        borderColor: AppColor.defaultBackground,
        borderWidth: 1,
        flexDirection: "row",
    },
    homeView: {
        alignSelf: "center",
        padding: 5,
    },
    HomeText: {
        fontFamily: fonts.regular,
        fontSize: RFValue(10),
        color: "#5578A1",
    },
    dropAddress: {
        fontFamily: fonts.regular,
        fontSize: RFValue(10),
        color: "rgba(0,0,0,.8)",
    },
    imgStyle: {
        height: height * 0.1,
        width: width * 0.2,
        alignSelf: "center",
    },
    imgView: {
        height: 20,
        width: 20,
        alignSelf: "center",
    },
    showMain: {
        position: "absolute",
        width: width,
        flex: 1,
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
        alignSelf: "center",
        marginTop: height * 0.45,
        padding: 30,
        backgroundColor: "#eeee",
        borderRadius: 5,
    },

    mainView: {
        width: width,
        backgroundColor: "transparent",
        position: "absolute",
        justifyContent: "space-between",
        bottom: 0,

    },
    text: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        marginTop: 8,
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
    },
    dateandtiempickbuton: {
        width: width / 2 + 20,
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
        width: width - 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 40,
        backgroundColor: "gray",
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
    leftButton: {
        width: width / 2 - 30,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: AppColor.hightlightColor,
        marginVertical: 5,
        marginTop: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,

        elevation: 10,
    },
    rightButton: {
        width: width / 2 - 30,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        backgroundColor: AppColor.hightlightColor,
        borderWidth: 0,
        marginVertical: 5,
        marginTop: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 10,
    },
    summaryBottomSheetContainer: {
        backgroundColor: '#F8F8FF',
        padding: responsiveWidth(5),
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        //height:height * .50,
        width: width,
        position: "absolute",
    },
    summaryDetailsContainer: {
        padding: responsiveWidth(5),
        backgroundColor: AppColor.white,
        borderRadius: 15,
        marginBottom: responsiveHeight(1)
    },
    blackHeaderText: {
        color: 'black',
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        marginTop: responsiveHeight(1)
    },
    timeText: {
        color: '#717171',
        fontSize: RFValue(12),
        width: responsiveWidth(65),
        // borderWidth: 1,
        lineHeight: RFValue(13),
        minHeight: 30,
        textAlignVertical: 'center',
        fontFamily: fonts.regular,
    },
    divider: {
        width: responsiveWidth(87.5),
        alignSelf: 'center',
    },
    notesInputContainer: {
        borderWidth: 1,
        fontFamily: fonts.regular,
        padding: responsiveWidth(2.5),
        height: responsiveHeight(10),
        color: 'black',
        marginTop: responsiveHeight(1),
        textAlign: "left",
        textAlignVertical: "top",
        borderRadius: 5,
        borderColor: '#E1E1E1',
        backgroundColor: '#F9F9F9'
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: responsiveHeight(2),
        width: responsiveWidth(85),
    },
    buttonLeft: {
        height: responsiveHeight(6),
        width: responsiveWidth(39),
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
        height: responsiveHeight(6),
        width: responsiveWidth(39),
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
    headerContainer: {
        position: "absolute",
        zIndex: 100,
        left: 10,
        marginTop: headerBarMarginTop,
    }
});
export default styles