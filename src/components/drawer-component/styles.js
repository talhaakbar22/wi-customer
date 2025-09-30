// import { Dimensions, StyleSheet, } from "react-native"
// import { RFValue } from "react-native-responsive-fontsize"
// import { AppImages } from "../../assets/Images"
// import { AppColor } from "../../constants/Colors"
// import fonts from "../../constants/fonts"
// const { height, width } = Dimensions.get("screen")
// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: AppColor.drawerBackground,
//     },
//     container: {
//         justifyContent: "center",
//         marginBottom: height * 0.03,
//     },
//     userMainContainer: {
//         flexDirection: "row",
//         marginTop: 20,
//         marginBottom: 50,
//         alignItems:'center',
//     },
//     imageContainer: {
//         marginLeft: 5,
//     },
//     innerView: {
//         flexDirection: "row",
//         marginLeft: width * 0.05,
//         // marginTop: Platform.OS === "android" ? STATUS_BAR_HEIGHT_ANDROID : 0,
//     },
//     editProfileTouch: {
//         justifyContent: "flex-start",
//         shadowColor: "black",
//         shadowOffset: { width: 1, height: 10 },
//         shadowOpacity: 0.5,
//         shadowRadius: 7,
//         elevation: 15,
//         marginRight: width * 0.01,
//     },
//     profileURL: {
//         height: height * 0.08,
//         width: height * 0.08,
//         borderRadius: (height * 0.08) / 2,
//     },
//     editText: {
//         alignSelf: "center",
//         color: AppColor.greyColor,
//         marginTop: height * -0.035,
//         fontWeight: "800",
//         fontFamily: fonts.bold,
//         // marginTop:-height * 0.1
//     },
//     nameView: {
//         // justifyContent:'center',
//         // alignItems: "center",
//         // flexDirection: "row",
//         // width: height * 0.2,
//         // marginLeft: 12,
//         marginTop: "4%",
//         width: '70%'
//     },
//     nameText: {
//         alignSelf: "center",
//         // marginTop: -15,
//         color: AppColor.defaultBackground,
//         fontSize: RFValue(16),
//         fontFamily: fonts.bold,
//         width: "100%",
//     },
//     starView: {
//         flexDirection: "row",
//         alignItems: 'center',
//         // alignSelf: "center",
//         // marginTop: -10,
//         // marginLeft: 5,
//     },
//     starIcon: {
//         height: 15,
//         width: 15,
//         alignSelf: "center",
//     },
//     ratingText: {
//         // width: 25,
//         color: AppColor.defaultBackground,
//         fontSize: RFValue(16),
//         fontFamily: fonts.bold,
//     },
//     journeyText: {
//         marginLeft: width * 0.04,
//         fontSize: RFValue(12),
//         fontFamily: fonts.softsemibold,
//         marginVertical: 20,
//     },
//     drividerView: {
//         backgroundColor: "#C7C7CC",
//         height: 0.8,
//         // alignSelf:'flex-end'
//     },
//     vehicleText: {
//         marginLeft: width * 0.04,
//         fontSize: RFValue(12),
//         fontFamily: fonts.softsemibold,
//         marginVertical: 20,
//     },
//     paymentView: {
//         backgroundColor: "#C7C7CC",
//         height: 0.6,
//         marginHorizontal: width * 0.02,
//         // alignSelf:'flex-end'
//     },
//     paymentText: {
//         marginLeft: width * 0.04,
//         fontSize: RFValue(12),
//         fontFamily: fonts.softsemibold,
//         marginVertical: 20,
//     },
//     helpView: {
//         backgroundColor: "#C7C7CC",
//         height: 0.3,
//         marginHorizontal: width * 0.02,
//         // alignSelf:'flex-end'
//     },
//     helpText: {
//         marginLeft: width * 0.04,
//         fontSize: RFValue(12),
//         fontFamily: fonts.softsemibold,
//         marginVertical: 20,
//     },
//     promoCodeView: {
//         backgroundColor: "#C7C7CC",
//         height: 0.3,
//         marginHorizontal: width * 0.02,
//         // alignSelf:'flex-end'
//     },
//     promoCodeText: {
//         marginLeft: width * 0.04,
//         fontSize: RFValue(12),
//         fontFamily: fonts.softsemibold,
//         marginVertical: 20,
//     },
//     settingView: {
//         backgroundColor: "#C7C7CC",
//         height: 0.3,
//         marginHorizontal: width * 0.02,
//         // alignSelf:'flex-end'
//     },
//     settingText: {
//         marginLeft: width * 0.04,
//         fontSize: RFValue(12),
//         fontFamily: fonts.softsemibold,
//         marginVertical: 20,
//     },
//     signView: {
//         // backgroundColor: 'black',
//         // height: '8%',
//         bottom: 5,
//         position: "absolute",
//         width: "100%",
//     },
//     signTouch: {
//         backgroundColor: "white",
//         // marginVertical: 20,
//         justifyContent: "center",
//     },
//     signText: {
//         marginLeft: width * 0.04,
//         fontSize: RFValue(12),
//         fontFamily: fonts.softsemibold,
//         marginVertical: 20,
//     },
//     lastView: {
//         backgroundColor: "#C7C7CC",
//         height: 0.3,
//         marginHorizontal: width * 0.02,
//         // alignSelf:'flex-end'
//     },
//     signUpCardContainer: {
//         marginHorizontal: width * 0.04,
//         backgroundColor: AppColor.drawerBackground,
//         marginBottom: 20,
//     },
//     drawerItemsMainContainer: {
//         justifyContent: "space-between",
//         backgroundColor: AppColor.drawerBackground,
//     },
//     drawerItemContainer: {
//         backgroundColor: "white",
//         height: 60,
//     },
// })
// export default styles
import { Dimensions, StyleSheet, } from "react-native"
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions"
import { RFValue } from "react-native-responsive-fontsize"
import { AppImages } from "../../assets/Images"
import { AppColor } from "../../constants/Colors"
import fonts from "../../constants/fonts"
const { height, width } = Dimensions.get("screen")
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColor.defaultBackground,
    },
    container: {
        justifyContent: "center",
        marginBottom: height * 0.03,
    },
    userMainContainer: {
        flexDirection: "row",
        alignItems: 'center',
        width: responsiveWidth(70),
        alignSelf: 'center',
        marginVertical: responsiveHeight(3.5),
    },
    imageContainer: {
        marginHorizontal: responsiveWidth(1),
    },
    whiteDivider: {
        backgroundColor: AppColor.white,
        width: responsiveWidth(50),
        alignSelf: 'center',
        marginBottom: responsiveHeight(2),

    },
    drawerItemsContainer: {
        flex: 1,
        justifyContent: 'space-between',
        paddingBottom: responsiveHeight(2),
        backgroundColor: AppColor.defaultBackground,
    },
    innerView: {
        flexDirection: "row",
        marginLeft: width * 0.05,
        // marginTop: Platform.OS === "android" ? STATUS_BAR_HEIGHT_ANDROID : 0,
    },
    editProfileTouch: {
        justifyContent: "flex-start",
        shadowColor: "black",
        shadowOffset: { width: 1, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 7,
        elevation: 15,
        marginRight: width * 0.01,
    },
    profileURL: {
        height: height * 0.08,
        width: height * 0.08,
        borderRadius: (height * 0.08) / 2,
        borderWidth: 1,
        borderColor: AppColor.white,
    },
    editText: {
        alignSelf: "center",
        color: AppColor.greyColor,
        marginTop: height * -0.035,
        fontWeight: "800",
        fontFamily: fonts.bold,
        // marginTop:-height * 0.1
    },
    nameView: {
        // justifyContent:'center',
        // alignItems: "center",
        // flexDirection: "row",
        // width: height * 0.2,
        // marginLeft: 12,
        marginTop: "4%",
        width: responsiveWidth(40),
        marginLeft: 10
    },
    nameText: {
        alignSelf: "center",
        // marginTop: -15,
        color: AppColor.white,
        fontSize: RFValue(16),
        fontFamily: fonts.bold,
        width: "100%",
    },
    starView: {
        flexDirection: "row",
        alignItems: 'center',
        // alignSelf: "center",
        // marginTop: -10,
        // marginLeft: 5,
    },
    starIcon: {
        height: 15,
        width: 15,
        alignSelf: "center",
    },
    ratingText: {
        // width: 25,
        color: AppColor.white,
        fontSize: responsiveFontSize(1.5),
        fontFamily: fonts.bold,
    },
    journeyText: {
        // marginLeft: width * 0.04,
        // fontSize: RFValue(12),
        // fontFamily: fonts.softsemibold,
        // marginVertical: 20,
        color: AppColor.white,
        fontFamily: fonts.softsemibold,
        fontSize: responsiveFontSize(2),
        // marginLeft: responsiveWidth(2),
    },
    promoCodeSubtitle: {
        // marginLeft: width * 0.04,
        // fontSize: RFValue(12),
        // fontFamily: fonts.softsemibold,
        // marginVertical: 20,
        color: AppColor.white,
        fontFamily: fonts.light,
        fontSize: responsiveFontSize(1.5),
        // marginLeft: responsiveWidth(2),
    },
    iconContainer: {
        // marginRight: responsiveWidth(2),
        width: responsiveWidth(10),
        height: responsiveHeight(8),
        justifyContent: 'center',
        alignItems: 'flex-start'
    },
    liveRequestAmountText: {
        textAlign: 'center',
        color: 'white',
        fontSize: responsiveFontSize(1.25)
    },
    notificationIconNumberContainer: {
        position: 'absolute',
        top: responsiveHeight(0.5),
        right: responsiveWidth(1.5),
        borderRadius: 100,
        height: responsiveFontSize(2.5),
        width: responsiveFontSize(2.5),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'red',
    },
    drividerView: {
        backgroundColor: "#C7C7CC",
        height: 0.8,
        // alignSelf:'flex-end'
    },
    vehicleText: {
        marginLeft: width * 0.04,
        fontSize: RFValue(12),
        fontFamily: fonts.softsemibold,
        marginVertical: 20,
    },
    paymentView: {
        backgroundColor: "#C7C7CC",
        height: 0.6,
        marginHorizontal: width * 0.02,
        // alignSelf:'flex-end'
    },
    paymentText: {
        marginLeft: width * 0.04,
        fontSize: RFValue(12),
        fontFamily: fonts.softsemibold,
        marginVertical: 20,
    },
    helpView: {
        backgroundColor: "#C7C7CC",
        height: 0.3,
        marginHorizontal: width * 0.02,
        // alignSelf:'flex-end'
    },
    helpText: {
        marginLeft: width * 0.04,
        fontSize: RFValue(12),
        fontFamily: fonts.softsemibold,
        marginVertical: 20,
    },
    promoCodeView: {
        backgroundColor: "#C7C7CC",
        height: 0.3,
        marginHorizontal: width * 0.02,
        // alignSelf:'flex-end'
    },
    promoCodeText: {
        marginLeft: width * 0.04,
        fontSize: RFValue(12),
        fontFamily: fonts.softsemibold,
        marginVertical: 20,
    },
    settingView: {
        backgroundColor: "#C7C7CC",
        height: 0.3,
        marginHorizontal: width * 0.02,
        // alignSelf:'flex-end'
    },
    settingText: {
        marginLeft: width * 0.04,
        fontSize: RFValue(12),
        fontFamily: fonts.softsemibold,
        marginVertical: 20,
    },
    signView: {
        // backgroundColor: 'black',
        // height: '8%',
        // bottom: 5,
        // position: "absolute",
        // width: "100%",
    },
    signTouch: {
        backgroundColor: "white",
        // marginVertical: 20,
        justifyContent: "center",
    },
    signText: {
        marginLeft: width * 0.04,
        fontSize: RFValue(12),
        fontFamily: fonts.softsemibold,
        marginVertical: 20,
    },
    lastView: {
        backgroundColor: "#C7C7CC",
        height: 0.3,
        marginHorizontal: width * 0.02,
        // alignSelf:'flex-end'
    },
    signUpCardContainer: {
        // marginHorizontal: width * 0.04,
        backgroundColor: AppColor.defaultBackground,
        marginBottom: 20,
    },
    drawerItemsMainContainer: {
        justifyContent: "space-between",
        backgroundColor: AppColor.defaultBackground,
    },
    drawerItemContainer: {
        // backgroundColor: "white",
        // height: 60,
        backgroundColor: AppColor.defaultBackground,
        height: responsiveHeight(8),
        width: responsiveWidth(60),
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        // borderWidth: 1,
        // justifyContent: 'center',
    },
    signupToDriveButtonContainer: {
        backgroundColor: AppColor.white,
        width: responsiveWidth(70),
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        height: responsiveHeight(6),
        borderRadius: 20,
    },
    signupText: {
        fontSize: responsiveFontSize(2.2),
        color: AppColor.defaultBackground,
        fontFamily: fonts.bold,
    },
})
export default styles