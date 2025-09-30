import { StyleSheet, Dimensions } from "react-native";
import fonts from '../../../constants/fonts';
import { AppColor } from '../../../constants/Colors';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { RFValue } from "react-native-responsive-fontsize";
import { headerBarMarginTop } from "../../../constants/Dimens";
const { height } = Dimensions.get('screen')
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppColor.white,
        paddingBottom: 12,
    },
    mainHeader: {
        position: 'absolute',
        marginTop: headerBarMarginTop,
        // top: responsiveHeight(3),
        // alignItems: 'center',
        // flexDirection: 'row',
        zIndex: 100,
    },
    rideDetailContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 180,
    },
    imagesContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        zIndex: 5,
    },
    leftAvatar: {
        alignSelf: 'center',
        marginVertical: 1,
        position: 'relative',
        right: 20,
        zIndex: 5,
        backgroundColor: 'transparent',
    },
    rightAvatar: {
        alignSelf: 'center',
        marginVertical: 1,
        position: 'absolute',
        left: 25,
        backgroundColor: 'transparent',
    },
    pickupDropoffText: {
        fontSize: 16,
        fontFamily: fonts.medium,
        color: '#232323',
        opacity: 0.8,
    },
    dateTimeText: {
        fontSize: 12.62,
        color: '#000000',
        opacity: 0.5,
        fontFamily: fonts.medium,
    },
    transactionBlueContainer: {
        // alignItems: 'center',
        // justifyContent: 'center',
        // width: responsiveWidth(92.5),
        // // height: 151,
        // // marginHorizontal: 25,
        // backgroundColor: AppColor.defaultBackground,
        // borderRadius: 10,
        // alignSelf: 'center',
        // marginBottom: responsiveHeight(1),
        // paddingVertical: responsiveHeight(1)
        alignItems: 'center',
        justifyContent: 'center',
        width: responsiveWidth(93),
        // height: 151,
        // marginHorizontal: 25,
        paddingVertical: responsiveHeight(1),
        backgroundColor: AppColor.defaultBackground,
        borderRadius: 10,
        alignSelf: 'center',
        height: responsiveHeight(12)
    },
    transactionHeader: {
        fontSize: responsiveFontSize(2),
        color: 'white',
        fontFamily: fonts.medium,
    },
    amountText: {
        fontSize: responsiveFontSize(3.5),
        color: 'white',
        fontFamily: fonts.medium,
    },
    transactionDetailContainer: {
        // display: 'flex',
        // paddingTop: 20,
        // paddingLeft: 20,
        // paddingRight: 22,
        marginTop: responsiveHeight(1),
        width: responsiveWidth(92),
        // height: 248,
        padding: responsiveWidth(8),
        marginHorizontal: 25,
        borderRadius: 10,
        backgroundColor: AppColor.white,
        alignSelf: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    transactionDetailsHeader: {
        fontSize: 20,
        fontFamily: fonts.medium,
        color: '#1D1D1D',
        opacity: 0.85,
    },
    transactionDetailTextContainer: {
        // display: 'flex',
        flexDirection: 'row',
        fontSize: 16,
        marginTop: 15,
        justifyContent: 'space-between',
    },
    detailText: {
        color: '#666666',
        fontFamily: fonts.medium
    },
    couponCodeText: {
        color: AppColor.defaultBackground,
        fontFamily: fonts.medium
    },
    bottomSheetMainContainer: {
        // position: 'absolute',
        // bottom: 0,
        // width: responsiveWidth(100),
        // height: responsiveHeight(50),
        // borderTopRightRadius: 20,
        // borderTopLeftRadius: 20,
        backgroundColor: '#F8F8FF',
        paddingHorizontal: 15,
        // zIndex: 2
    },
    customerImageAndNameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    customerImage: {
        height: responsiveWidth(15),
        width: responsiveWidth(15),
        borderRadius: 100,
        resizeMode: 'cover',
        marginRight: 10
    },
    additionalText: {
        color: '#717171',
        fontSize: RFValue(12),
        fontFamily: fonts.regular,
    },
    customerDetailsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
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
})
export default styles