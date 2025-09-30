import { Dimensions, StyleSheet, } from "react-native";
import { AppColor } from "../../../constants/Colors";
const { height, width } = Dimensions.get("screen");
import fonts from "../../../constants/fonts";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize
} from "react-native-responsive-dimensions"
import { headerBarMarginTop } from "../../../constants/Dimens";
const styles = StyleSheet.create({
    map: {
        width: width,
    },
    showMain: {
        marginTop: height * .5,
        width: width,
        padding: 10,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopColor: "#eeeeee",
        shadowColor: "#000000",
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 15.0,
        elevation: 1,
        height: height * .5,
        opacity: 5,
        zIndex: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    infoImg: {
        height: 15,
        width: 15,
        marginLeft: 5,
        resizeMode: "contain",
    },
    loader: {
        position: "absolute",
        zIndex: 5555555,
        alignSelf: "center",
        marginTop: height * 0.45,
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

    container: {
        // width: width - 40,
        // flex: 1,
        // marginTop: 10,
        // borderBottomColor: "rgba(0,0,0,.4)",
        // borderBottomWidth: 1,
        // alignItems: "center",
        flex: 1,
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
        color: "rgba(0,0,0,.8)",
        fontSize: responsiveFontSize(1.8),
        fontFamily: fonts.semibold,
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontSize: responsiveFontSize(1.8),
        fontFamily: fonts.medium,
        width: responsiveWidth(61)
    },
    bodyBackground: {
        backgroundColor: "rgba(0,0,0,1)",
        width: width - 40,
    },
    bodyContainer: {
        padding: 1,
        //flexGrow: 1 ,

        paddingLeft: 2,
        width: width - 20,
        paddingBottom: 40,
        justifyContent: "center",

    },
    button: {
        width: width / 2.5,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: AppColor.hightlightColor,
        // paddingVertical: 10,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        height: responsiveHeight(5),
    },
    horizontalline: {
        zIndex: 0,
        // marginTop: hp(1),
        // marginBottom: hp(1),
        height: responsiveHeight(0.1),
        backgroundColor: '#F1F1F5',
        alignSelf: 'center'
    },
    buttonCancel: {
        width: width - 40,
        borderRadius: 5,
        alignSelf: "center",
        borderRadius: 40,
        backgroundColor: AppColor.hightlightColor,
        height: hp(5),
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
    textRowStyle: {
        width: width - 40,
        alignItems: "center",
        marginVertical: hp(.3),
        flexDirection: "row",
    },
    Row: {
        flexDirection: "row",
        width: width - 40,
        height: responsiveHeight(8),
        alignSelf: "center",
        alignItems: "center",
    }
});
export default styles