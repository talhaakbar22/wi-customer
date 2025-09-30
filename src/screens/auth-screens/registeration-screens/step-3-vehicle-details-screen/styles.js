import { Dimensions, StyleSheet, Platform, } from 'react-native'
import { AppColor } from '../../../../constants/Colors'
const { height, width } = Dimensions.get('screen')
import { RFValue } from 'react-native-responsive-fontsize'
import { STATUS_BAR_HEIGHT_ANDROID } from '../../../../utils/dimens'
import fonts from '../../../../constants/fonts'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { headerBarMarginTop } from '../../../../constants/Dimens';

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        paddingVertical: headerBarMarginTop,
    },
    hamburgerIconContainer: {
        // borderWidth: 1,
        // borderColor: '#D1D1D1',
        // backgroundColor: 'white',
        height: 40,
        width: 40,
        // justifyContent: 'center',
        // alignItems: 'center',
        borderRadius: 10,
        // marginTop: -responsiveHeight(5),
        marginLeft: responsiveWidth(5),
    },
    image: {
        width: responsiveWidth(29),
        height: responsiveWidth(29),
        borderRadius: 100,
        borderWidth: 2,
        resizeMode: 'contain',
        alignSelf: 'center',
        borderColor: AppColor.white,
    },
    notRecievedView: {
        flexDirection: 'row',
        // marginTop: 20,
        alignItems: 'center',
        fontFamily: fonts.semibold,
        fontSize: RFValue(14),
        // marginHorizontal: responsiveWidth(5),

        alignSelf: 'center',
        color:'#000'
    },
    acceptView: {
        flexDirection: 'row',
        marginVertical: responsiveHeight(2),
        marginLeft: responsiveWidth(2)
    },
    checkboxIcon: {
        height: 20,
        width: 20,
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
        marginLeft: 1,
        marginTop: 3,
        fontFamily: fonts.regular,
        fontSize: RFValue(12),
    },
    imageContainer: {
        width: responsiveWidth(30),
        height: responsiveWidth(30),
        resizeMode: 'cover',
        alignSelf: 'center',
        marginVertical: responsiveHeight(2),
        borderRadius: 100,
        borderWidth: 1,
        borderColor: AppColor.defaultBackground,
    },
    iconContainer: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: AppColor.defaultBackground,
        height: 40,
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 100,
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
        width: responsiveWidth(35),
    },
    dividerText: {
        fontSize: responsiveFontSize(1.5),
        color: 'grey',
        textAlign: 'center'
    },
    socialLoginButtonContainer: {
        height: responsiveHeight(6),
        width: responsiveWidth(90),
        alignItems: 'center',
        // marginLeft: -5,
        margin: 8,
        flexDirection: 'row',
        borderRadius: 5,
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
    safeArea: {
        backgroundColor: 'white',
        flex: 1,
        // paddingHorizontal: 20,
    },
    scrollViewContainer: { flexGrow: 1 },
    container: {
        flex: 1,
        alignItems: 'center',
        // justifyContent: 'space-between',
    },
    getStarted: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(16),
        fontFamily: fonts.softsemibold,
        alignSelf: 'center',
        marginVertical: responsiveHeight(2)
    },
    loader: {
        position: 'absolute',
        alignSelf: 'center',
        // marginTop:height*0.46,
        zIndex: 1212,
        height: height,
        width: width,
        justifyContent: 'center',
    },
    body: {
        // justifyContent: 'space-around',
        marginHorizontal: 2,
        marginTop: 30,
    },
    mobileText: {
        marginBottom: Platform.OS === 'ios' ? -2 : -10,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
    },
    mainView: {
        // alignSelf: 'center',
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    countryPicker: {
        height: 50,
        width: 50,
        marginTop: 10,
    },
    callingCodeText: {
        alignSelf: 'center',
        fontSize: 14,
        // marginHorizontal: 6,
        width: 50,
        marginTop: 10,
    },
    centerView: {
        height: 20,
        width: 20,
    },
    imgView: {
        height: 15,
        width: 15,
    },
    accpetText: {
        marginLeft: 5,
        fontFamily: fonts.regular,
        fontSize: RFValue(12),
    },
    terms: {
        color: AppColor.defaultBackground,
        marginLeft: 5,
        fontFamily: fonts.regular,
        fontSize: RFValue(12),
    },
    inputText: {
        marginBottom: Platform.OS === 'ios' ? 0 : -5,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
    },
    textInput: {
        borderBottomWidth: 1,
        borderBottomColor: AppColor.defaultBackground,
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.softsemibold,
        paddingBottom: 0,
        // marginLeft:Platform.OS==='ios'? -1:-5
    },
    toppMargin: {
        marginTop: height * 0.019,
    },
    profilePicOuter: {
        borderRadius: 15,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        backgroundColor: AppColor.white,
        width: responsiveWidth(90),
        alignSelf: 'center',
        padding: responsiveWidth(5),
        marginTop: responsiveHeight(1.5),
    },
    profilePicInner: {
        flexDirection: 'row',
        width: responsiveWidth(80),
        alignSelf: 'center',
        // elevation: 5,
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: 0 },
        // shadowOpacity: 0.1,
        // shadowRadius: 5,
        // backgroundColor: AppColor.white,
        alignItems: 'center',
        // borderRadius: 5,
        paddingVertical: responsiveHeight(1),
    },
    alertIcon: {
        marginHorizontal: responsiveWidth(1),
    },
    profilePicHead: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.semibold
    },
    profilePicText: {
        color: '#202020',
        fontSize: RFValue(8),
        fontFamily: fonts.regular,
        width: responsiveWidth(65),
    },
    uploadButton: {
        alignSelf: 'flex-end',
        backgroundColor: AppColor.defaultBackground,
        height: height * 0.05,
        width: width * 0.4,
        borderRadius: 10,
        justifyContent: 'center',
        // marginTop: height * 0.02,
        // marginBottom: height * 0.016,
        flexDirection: 'row',
        alignItems: 'center',
    },

    uploadText: {
        color: 'white',
        alignSelf: 'center',
        fontSize: RFValue(14),
    },
})
export default styles