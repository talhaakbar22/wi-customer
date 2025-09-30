import { Dimensions, StyleSheet, } from 'react-native';
const { height, width } = Dimensions.get('screen')
import { AppColor } from '../../../constants/Colors';
import { RFValue } from "react-native-responsive-fontsize";
import fonts from '../../../constants/fonts';
import { scale, verticalScale } from 'react-native-size-matters';
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

const styles = StyleSheet.create({
    mainView: {
        position: 'absolute',
        width: width,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopColor: '#eeeeee',
        shadowColor: "#000000",
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 15.00,
        elevation: 1,
        bottom: 0,
        zIndex: 10,
        opacity: 5,
    },
    horizontalline: {
        zIndex: 0,

        height: 2,
        backgroundColor: '#F1F1F5'
    },
    locationInputText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        fontFamily: fonts.regular,
        flex: 1,
        letterSpacing: 0.5,
        paddingTop: 10,
        padding: scale(10),
        width: responsiveWidth(60)
    },
    textInputContainer: {
        height: height * 0.05,
        width: width * 0.92,
        borderRadius: 8,
        borderWidth: 1,
        backgroundColor: "white",
        borderColor: AppColor.defaultBackground,
        marginTop: 10,
        marginLeft: 6,
        overflow: "visible",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    infoImg: {
        height: 15,
        width: 15,
        resizeMode: "contain",
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        width: width * .8,
        justifyContent: 'space-between',
    },
    YesNoSure: {
        flexDirection: 'row',
        alignItems: 'center',
        height: verticalScale(40),
        width: (width * .8) / 3
    },
    carAccess: {
        flexDirection: 'row',
        alignItems: 'center',
        height: verticalScale(25),
        width: (width * .8)
    },
    textinfoView: {
        flexDirection: 'row',
        alignItems: 'center',
        zIndex: 100,
        height: verticalScale(40),
        width: width - 40,
        backgroundColor: "#fff"
    },
    listText: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        marginLeft: 15,
        letterSpacing: 0.5
    },
    popupText: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.medium,
        padding: scale(10),
        letterSpacing: 0.5
    }

})
export default styles