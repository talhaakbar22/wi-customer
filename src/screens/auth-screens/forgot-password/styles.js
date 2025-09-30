import { Dimensions, StyleSheet, Platform } from 'react-native';
import { AppColor } from '../../../constants/Colors'
const { height, width } = Dimensions.get('screen')
import { RFPercentage, RFValue } from "react-native-responsive-fontsize";
import { STATUS_BAR_HEIGHT_ANDROID } from '../../../utils/dimens';
import fonts from '../../../constants/fonts';
import { responsiveHeight } from 'react-native-responsive-dimensions';
const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: 'white',
        // height:height,
        flex: 1,
    },
    scrollViewContainer: {
        marginHorizontal: width * 0.05,
        height: height,
        // height: '22%',
        backgroundColor: 'white'
    },
    container: {
        marginTop: STATUS_BAR_HEIGHT_ANDROID
    },
    loader: {
        position: 'absolute',
        marginTop: height * 0.4,
        alignSelf: 'center',
        zIndex: 555555
    },
    forgetPasswordText: {
        // color: AppColor.defaultBackground,
        // fontSize: RFValue(24),
        // marginTop: 30,
        // // marginBottom: height * 0.02,
        // fontFamily: fonts.softsemibold,
        // alignSelf:Platform.OS=='ios'?'auto': 'center'
        color: AppColor.defaultBackground,
        fontSize: RFValue(20),
        marginTop: 30,
        fontFamily: fonts.regular,
        alignSelf: 'center',
    },
    nextTextView: {
        flexDirection: 'row',
        marginVertical: 15
    },
    root: {
        flex: 1,
        // padding: 20
    },
    codeFieldRoot: {
        marginTop: 20
    },
    cell: {
        borderRadius: 15,
        // borderColor: AppColor.defaultBackground,
        height: 70,
        width: 70,
        // borderWidth: 1.5,
        marginRight: 5,
        textAlign: 'center',
        textAlignVertical: 'center',
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        justifyContent: 'center',
        alignItems: 'center',
        lineHeight: 60,
        backgroundColor: '#F9F9F9',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    focusCell: {
        borderColor: AppColor.defaultBackground,
        borderWidth: 1.5,
    },
    mainView: {
        // justifyContent: 'space-around',
        marginHorizontal: 2
    },
    entertextView: {
        // justifyContent: 'space-around',
        marginHorizontal: 2,
        marginTop: "5%",
    },
    passwordText: {
        marginBottom: Platform.OS === 'ios' ? -2 : -10,
        fontSize: RFValue(12),
        fontFamily: fonts.medium
    },
    showPasswordView: {
        flexDirection: 'row',
        marginTop: 15
    },
    textInput: {
        borderRadius: 15,
        borderColor: AppColor.defaultBackground,
        height: 50,
        width: 50,
        borderWidth: 1.5,
        marginRight: 5,
        textAlign: 'center',
        fontSize: RFValue(16),
        color: AppColor.defaultBackground
    },
    body: {
        // alignSelf: 'center',
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    countryPicker: {
        height: 50,
        width: 50,
        marginTop: 10
    },
    callingCodeText: {
        alignSelf: 'center',
        fontSize: 14,
        // marginHorizontal: 6,
        width: 50,
        marginTop: 10
    },
    buttonView: {
        alignSelf: 'flex-end',
        marginVertical: 15
    },
    innerButtonView: {
        // justifyContent: 'center',
        // height: '15%',
        // marginHorizontal:width*0.04
        marginTop: responsiveHeight(1.5),
    },
    newAccountView: {
        alignSelf: 'center',
        marginVertical: 10,
        flexDirection: 'row'
    },
    signUpText: {
        color: AppColor.defaultBackground
    }
});
export default styles