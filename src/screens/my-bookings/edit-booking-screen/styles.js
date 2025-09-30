import { StyleSheet, Dimensions } from 'react-native'// define your styles
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { AppColor } from '../../../constants/Colors';
import fonts from '../../../constants/fonts';
import { RFValue } from 'react-native-responsive-fontsize';
import { headerBarMarginTop } from '../../../constants/Dimens';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { verticalScale } from 'react-native-size-matters';
const { height, width } = Dimensions.get("screen");
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8FF',
        paddingTop: headerBarMarginTop,
    },
    scrollViewContainer: {
        // height: height - getStatusBarHeight(),
        flexGrow: 1,
        backgroundColor: AppColor.white,
    },
    mainHeaderContainer: {
        marginTop: headerBarMarginTop,
        width: width,
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        alignItems: 'center',
        flexDirection: 'row',
    },
    backIconContainer: {
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: 'white',
        height: 40,
        width: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10
    },
    menuIconContainer: {
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: 'white',
        height: 40,
        width: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100
    },
    bottomSheetMainContainer: {
        width: width,
        backgroundColor: '#F8F8FF',
        padding: 15,
    },
    rideDetailsContainer: {
        padding: 10,
        backgroundColor: 'white',
        borderRadius: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    additionalText: {
        color: '#717171',
        fontSize: RFValue(12),
        fontFamily: fonts.regular,
        marginLeft: 10,
    },
    quotesHeaderContainer: {
        paddingTop: 5,
        paddingHorizontal: 5
    },
    rescheduleRequestText: {
        color: AppColor.white,
        fontSize: RFValue(12),
        fontFamily: fonts.regular,
        width: responsiveWidth(70),
    },
    optionsContainer: {
        flexDirection: "row",
        backgroundColor: "#0000",
        marginLeft: 10
    },
    radioButtonContainer: {
        flexDirection: "row",
        height: verticalScale(35),
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0000"
    },
    radioButtonTitle: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
        marginLeft: 10
    },
    text: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
    },
    textInputContainer: {
        width: responsiveWidth(80),
        alignSelf: 'flex-start',
        height: responsiveHeight(5.5),
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 10,
        borderColor: '#D0D0D0',
        paddingLeft: responsiveWidth(.5),
        marginTop: responsiveHeight(1.5),
        backgroundColor: '#EBEBEB',
    },
    vehicleGetDataContainer: {
        width: width - 40,
        marginVertical: 0
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 10
    },
    datePicker: {
        backgroundColor: 'white',
        zIndex:5
    },
    notesInputContainer: {
        borderWidth: 1,
        fontFamily: fonts.regular,
        padding: responsiveWidth(2.5),
        height: responsiveHeight(10),
        color: AppColor.textColor,
        marginTop: responsiveHeight(1),
        textAlign: "left",
        textAlignVertical: "top",
        borderRadius: 5,
        borderColor: '#E1E1E1',
        backgroundColor: '#F9F9F9'
    },
    locationAllDataContainer: {
        marginTop: 5,
        flexDirection: 'row',
        zIndex:100,
    },
    locationContainer: {
        flexDirection: 'row',
        marginBottom: 5,
        alignItems: 'center'
    },
    startLocationIconContainer: {
        backgroundColor: AppColor.defaultBackground,
        // borderWidth: 1,
        // borderColor: AppColor.defaultBackground,
        width: 20,
        height: 30,
        borderRadius: 40,
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 5,
        // marginRight: 5
    },
    locationIconsMainContainer: {
        justifyContent: 'space-between',
        alignItems: 'center',
        width: 25,
        marginVertical: 10
    },
    greySmallDot: {
        height: 3,
        width: 3,
        backgroundColor: '#C8C7CC',
        borderRadius: 100,
        marginVertical: 1,
    },
    addressText: {
        color: '#717171',
        fontSize: responsiveFontSize(1.6),
        width: responsiveWidth(65),
        // borderWidth: 1,
        // lineHeight: RFValue(13),
        minHeight: responsiveFontSize(3.15),
        textAlignVertical: 'center',
        fontFamily: fonts.regular,
    },
    whiteDot: {
        height: 8,
        width: 8,
        borderRadius: 100,
        backgroundColor: 'white'
    },
    centerLocationIconContainer: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'black',
        width: 19,
        height: 29,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        // marginRight: 5
    },
    endLocationIconContainer: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'black',
        width: 19,
        height: 29,
        borderRadius: 40,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 5,
        // marginRight: 5
    },
    locationTextMainContainer: {
        justifyContent: 'space-between',
        marginLeft: 6
    },
    blackDot: {
        height: 8,
        width: 8,
        borderRadius: 100,
        backgroundColor: 'black'
    },
    imageIconStyle: {
        width: responsiveFontSize(3.15),
        height: responsiveFontSize(3.15),
        resizeMode: 'contain',
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.medium,
        fontSize: RFValue(14),
    },
});
export default styles