import { Dimensions, StyleSheet, StatusBar, Platform, } from 'react-native'
import { AppColor } from '../../../../constants/Colors'
import { AppImages } from '../../../../assets/Images'
const { height, width } = Dimensions.get('screen')
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
import fonts from '../../../../constants/fonts'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: 'white',

    },
    scrollViewContainer: {
        minHeight: Platform.OS == 'android' ? height - StatusBar.currentHeight : height,
        width: width,
        flexGrow: 1,
        padding: 20,
        paddingTop: Platform.OS == 'ios' ? 0 : 20
    },
    headingView: {
        marginTop: 30,
        marginHorizontal: width * 0.015,
    },
    signinText: {
        color: AppColor.defaultBackground,
        fontWeight: '600',
    },
    getStarted: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(16),
        marginTop: Platform.OS === 'ios' ? height * 0.03 : height * 0.01,
        fontFamily: fonts.softsemibold,
        alignSelf: 'center',
    },
    socialLoginView: {
        flexDirection: "row",
        justifyContent: 'space-between',
        marginBottom: responsiveHeight(1),
        width: responsiveWidth(90),
        marginTop: responsiveHeight(3),
    },
    imgView: {
        height: height * 0.085,
        marginHorizontal: width * .05,
        width: width * 0.25,
        shadowColor: "#000",
        borderRadius: 10,
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    signUpwithEmailText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        marginTop: Platform.OS === 'ios' ? height * 0.01 : height * 0.01,
        fontFamily: fonts.softsemibold
    },
    passwordInput: {
        borderBottomWidth: 1,
        borderBottomColor: AppColor.defaultBackground,
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.semibold,
        paddingBottom: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    inputText: {
        marginBottom: Platform.OS === 'ios' ? 0 : -5,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
    },
    inputView: {
        marginHorizontal: 2,
        marginTop: height * 0.02,
    },
    textInput: {
        borderBottomWidth: 1,
        borderBottomColor: AppColor.defaultBackground,
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.softsemibold,
        paddingBottom: 0,
    },
    acceptView: {
        flexDirection: 'row',
        marginVertical: responsiveHeight(3),
        marginLeft: responsiveWidth(5)
    },
    checkboxIcon: {
        height: 21,
        width: 21,
        marginBottom: 1
    },
    acceptButton: {
        marginLeft: 10,
        fontFamily: fonts.regular,
        fontSize: RFValue(12),
        color: AppColor.defaultBackground,
    },
    termsOfService: {
        color: AppColor.defaultBackground,
        marginLeft: 5,
        marginTop: 3,
        fontFamily: fonts.regular,
        fontSize: RFValue(12),
    },
    buttonView: {
        marginVertical: 10,
    },
    signinView: {
        marginBottom: 30,
        alignSelf: 'center',
        marginVertical: 20,
        flexDirection: 'row',
    },
    signinText: {
        color: AppColor.defaultBackground,
        fontWeight: '600',
    },
    socialLoginButtonContainer: {
        height: responsiveHeight(6),
        width: responsiveWidth(30),
        alignItems: 'center',
        marginLeft: -5,
        margin: 2,
        flexDirection: 'row',
        borderRadius: 50,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
    },
    socialLoginIcon: {
        width: responsiveHeight(3),
        height: responsiveHeight(3),
        resizeMode: 'contain',
        marginRight: responsiveWidth(2)
    },
    socialLoginText: {
        color: '#475569',
        fontSize: responsiveFontSize(1.75),
        fontFamily: fonts.regular,
    },
    dividerMainContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: responsiveWidth(80),
        alignItems: 'center',
        alignSelf: 'center',
        marginVertical: responsiveHeight(2),
    },
    divider: {
        width: responsiveWidth(25),
    },
    dividerText: {
        fontSize: responsiveFontSize(1.5),
        color: 'grey',
        textAlign: 'center'
    },
    headerContainer: {
        marginLeft: responsiveHeight(-3),
    },
})
export default styles