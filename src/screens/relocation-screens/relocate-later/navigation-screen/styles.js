import { Dimensions, StyleSheet, } from "react-native";
import { AppColor } from "../../../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
const { height, width } = Dimensions.get("screen");
import fonts from "../../../../constants/fonts";
import { headerBarMarginTop } from "../../../../constants/Dimens";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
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
    map: {
        width: width,
    },
    showMain: {
        width: width,


    },
    loader: {
        position: "absolute",
        zIndex: 5555555,
        alignSelf: "center",
        marginTop: height * 0.35,
        backgroundColor: "rgba(0,0,0,.8)",
        padding: 25,
        borderRadius: 10,
    },
    mainView: {
        // height: 50,
        // width: "67%",
        backgroundColor: "transparent",
        position: "absolute",
        justifyContent: "space-between",
        flexDirection: "row",
        // marginTop: height * 0.03,
        marginTop: headerBarMarginTop,
    },
    Overlay: {
        flex: 1,
        width: width,
        height: responsiveHeight(92),
        opacity: 0.4,
        position: 'absolute',
        // alignContent:'center',
        alignItems: 'center',
        justifyContent: 'center',
        // top: 0,
        // bottom: 0,
        // left: 0,
        // right: 0,
        backgroundColor: AppColor.defaultBackground,
        // zIndex:

    },
    box: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        width: width - 80,
        height: responsiveHeight(7),
        marginBottom: responsiveHeight(25),
        position: 'absolute',
        top: responsiveHeight(18),
        left: 38,
        borderRadius: 10
    },
    boxTextp: {
        color: "#717171",
        fontSize: responsiveFontSize(1.3),
        fontFamily: fonts.semibold,
        width: responsiveWidth(63),
        textAlign: 'left',
        marginLeft: 5
    },
    boxText: {
        color: "rgba(0,0,0,.8)",
        fontSize: responsiveFontSize(2.5),
        fontFamily: fonts.semibold,
    },
    text: {
        color: AppColor.greyColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontSize: RFValue(18),
        fontFamily: fonts.medium,
    },
    button: {
        width: width / 3,
        borderRadius: 5,
        borderWidth: 1,
        backgroundColor: "#fff",
        borderColor: AppColor.hightlightColor,
        height: 40,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    infoImg: {
        height: 15,
        width: 15,
        resizeMode: "contain",
    },

    buttonCancel: {
        width: width - 40,
        borderRadius: 5,
        alignSelf: "center",
        borderRadius: 40,
        backgroundColor: AppColor.hightlightColor,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 10,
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