import { Dimensions, StyleSheet, } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { AppColor } from "../../constants/Colors";
const { height, width } = Dimensions.get("screen");
import { responsiveWidth } from "react-native-responsive-dimensions";
import fonts from "../../constants/fonts";
const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: "white",
        // borderColor: "#00903D",
        // borderWidth: 1,
        margin: 10,
        padding: 10,
        borderRadius: 8,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    quoteStatusAndVehicleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    quoteStatusContainer: {
        backgroundColor: '#E8FCF1',
        borderWidth: 1,
        borderColor: '#D9F4E5',
        padding: 5,
        borderRadius: 50,
        paddingHorizontal: 15,
    },
    quoteStatusText: {
        color: '#18C161',
        fontFamily: fonts.regular,
        fontSize: RFValue(12)
    },
    quoteStatusContainerCancelled: {
        backgroundColor: '#FDECEF',
        borderWidth: 1,
        borderColor: '#FCCDD6',
        padding: 5,
        borderRadius: 50,
        paddingHorizontal: 15,
    },
    quoteStatusTextCancelled: {
        color: '#F52D56',
        fontFamily: fonts.regular,
        fontSize: RFValue(12)
    },
    vehicleDetailContainer: {
        flexDirection: 'row',
        marginTop: 10,
        marginLeft: 3,
        alignItems: 'center'
    },
    vehicleDetailText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
        fontWeight: 'bold',
        marginRight: 5
    },
    registrationDetailText: {
        color: AppColor.white,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
        fontWeight: 'bold',
        marginRight: 5,
        backgroundColor: 'rgba(0,0,0,0.35)',
        borderRadius: 5,
        paddingHorizontal: 5,
    },
    locationAllDataContainer: {
        marginTop: 5,
        flexDirection: 'row',
    },
    locationIconsMainContainer: {
        justifyContent: 'space-between',
        alignItems: 'center',
        width: 25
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
    whiteDot: {
        height: 8,
        width: 8,
        borderRadius: 100,
        backgroundColor: 'white'
    },
    greySmallDot: {
        height: 3,
        width: 3,
        backgroundColor: '#C8C7CC',
        borderRadius: 100,
        marginVertical: 1,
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
    blackDot: {
        height: 8,
        width: 8,
        borderRadius: 100,
        backgroundColor: 'black'
    },
    addressText: {
        color: '#717171',
        fontSize: RFValue(12),
        width: responsiveWidth(65),
        // borderWidth: 1,
        lineHeight: RFValue(13),
        minHeight: 30,
        textAlignVertical: 'center',
        fontFamily: fonts.regular,
    },
    locationTextMainContainer: {
        justifyContent: 'space-between',
        marginLeft: 6
    },
    additionalText: {
        color: '#717171',
        fontSize: RFValue(12),
        fontFamily: fonts.regular,
    },
})
export default styles