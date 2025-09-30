import { Dimensions, StyleSheet } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
const { height, width } = Dimensions.get('screen')
import { AppColor } from "../../../constants/Colors";
import { headerBarMarginTop } from "../../../constants/Dimens";
import fonts from "../../../constants/fonts";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

const styles = StyleSheet.create({
    mainScreenContainer: {
        flex: 1,
        backgroundColor: "#ffff"
    },
    topBarContainer: {
        position: "absolute",
        // marginTop: height * 0.03,
        marginTop: headerBarMarginTop,
        // top: 20,
        zIndex: 100,
        // left: 20
    },
    loader: {
        position: "absolute",
        zIndex: 5555555,
        backgroundColor: "rgba(0,0,0,0.6)",
        padding: 25,
        borderRadius: 10,
        alignSelf: "center",
        marginTop: height * 0.35,
    },
    // Bottom Sheet Style Start
    keyLocationInputContainer: {
        flex: 1,
        zIndex: 100
    },
    showMain: {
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
        padding: 20,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    radioButtonContainer: {
        flexDirection: "row",
        alignContent: 'center',
        alignItems: 'center',
        backgroundColor: "#0000",
        padding: 10
    },
    enterLocationContainer: {
        marginVertical: 5,
    },
    locationTextInput: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        flex: 1,
        letterSpacing: 0.5,
    },
    locationsListContainer: {
        backgroundColor: "#0000",
        width: width,
        borderWidth: 0,
        borderColor: AppColor.defaultBackground,
        // height: 150,
    },
    locationsListLoader: {
        marginTop: 10
    },
    locationsFlatList: {
        backgroundColor: "#0000",
        width: width,
        // animated: "true",
        alignSelf: "center",
        // offset: 1,
        marginLeft: -35,
        marginTop: RFValue(20),
        // maxHeight: 150,
    },
    locationsFlatListItemSeparator: {
        height: 0,
        width: width - 100,
        backgroundColor: AppColor.defaultBackground,
        alignSelf: "center",
    },
    locationsFlatListItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,1)",
        paddingVertical: 10,
        borderBottomColor: "rgba(0,0,0,.2)",
        borderBottomWidth: 1,
        paddingRight: 20,
        width: width
    },
    locationsFlatListText: {
        letterSpacing: 0.5,
        color: "rgba(0,0,0,.8)",
        fontFamily: fonts.medium,
    },
    // Bottom Sheet Style End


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
    imgStyle: {
        height: height * 0.1,
        width: width * 0.2,
        alignSelf: "center",
    },
    dropAddress: {
        fontFamily: fonts.medium,
        fontSize: RFValue(9),
        color: "black",
        width: height * 0.15,
    },
    imgView: {
        height: 20,
        width: 20,
        alignSelf: "center",
        // marginTop: -15
    },
    mainView: {
        width: "100%",
        backgroundColor: "#ffffff",
        position: "absolute",
        justifyContent: "space-between",
        bottom: 0,

    },
    text: {
        color: AppColor.greyColor,
        fontFamily: fonts.medium,
        fontSize: RFValue(14),
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.medium,
        fontSize: RFValue(14),
    },
    dateandtiempickbuton: {
        width: width - 40,
        height: 40,

        paddingHorizontal: 5,
        borderRadius: 5,
        marginVertical: 5,
        justifyContent: "center",
        // alignItems: "center",
        borderColor: AppColor.hightlightColor,
        borderWidth: 1,
    },
    nextButton: {
        width: responsiveWidth(90),
        height: responsiveHeight(6),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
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
    nextButtonText: {
        fontFamily: fonts.bold,
        color: "#fff",
        fontSize: RFValue(14),
        alignSelf: 'center',
    },

});
export default styles