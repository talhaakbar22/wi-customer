import { Platform, StyleSheet, Dimensions } from 'react-native';
import { AppColor } from './../../constants/Colors'
const { height, width } = Dimensions.get('screen')
import { RFValue } from "react-native-responsive-fontsize";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import fonts from '../../constants/fonts';
import { headerBarMarginTop } from '../../constants/Dimens';
const styles = StyleSheet.create({
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        width: width,
        alignSelf: 'center',
        // backgroundColor: AppColor.defaultBackground
        // backgroundColor: AppColor.white,
    },
    logoContainer: {
        height: '17%',
        marginTop: 2,
    },
    logoStyle: {
        alignSelf: 'center',
        height: height * 0.12,
        width: width * 0.8
    },
    mainContainer: {
        flex: 1,
        paddingVertical: headerBarMarginTop,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    innerContainer: {
        marginHorizontal: width * 0.05,
    },
    textBody: {
        // marginBottom: responsiveHeight(2.5),

    },
    information: {
        color: '#000',
        fontSize: responsiveFontSize(2.7),
        fontFamily: fonts.medium,
        // alignSelf: 'start',
        // marginLeft:-responsiveWidth(3),
        marginTop: height * 0.07,
    },
    description: {
        fontSize: RFValue(18),
        color: 'white',
        // textAlign: 'center',
        marginTop: height * 0.09,
        fontFamily: fonts.medium
    },
    buttonView: {
        // marginBottom: responsiveHeight(2.5),
    },
    alreadyUserText: {
        color: AppColor.textColor,
        fontSize: responsiveFontSize(1.85),
        alignSelf: 'center',
        fontFamily: fonts.medium,
        marginTop: responsiveHeight(1.5),
    },
    loginText: {
        fontFamily: fonts.bold,
    },
    appDescriptionText: {
        width: responsiveWidth(75),
        // textAlign: 'center',
        color: '#616161',
        fontSize: responsiveFontSize(1.5),
        // alignSelf: 'center',
        fontFamily: fonts.medium,
        marginLeft: responsiveWidth(1),
        marginTop: height * 0.001,
    },
});
export default styles