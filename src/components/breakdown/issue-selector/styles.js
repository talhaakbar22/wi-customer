import { Dimensions, StyleSheet, } from 'react-native';
const { height, width } = Dimensions.get('screen')
import { AppColor } from '../../../constants/Colors';
import { RFValue } from "react-native-responsive-fontsize";
import fonts from '../../../constants/fonts';
import { moderateScale } from 'react-native-size-matters';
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
        opacity: 5,
    },
    gerrtingMessage: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        overflow: "hidden",
        resizeMode: "contain",
        paddingVertical: moderateScale(12),
        marginBottom: moderateScale(12),
    },
    morningtext: {
        color: AppColor.textColor,
        fontSize: RFValue(16),
        fontFamily: fonts.bold,
        textAlign: 'center',
        letterSpacing: 0.5,

    },
    bluetext: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
        marginHorizontal: width * 0.04,
        letterSpacing: 0.5
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        //  marginTop: 5,
        // borderTopColor: '#F1F1F5',
        // borderTopWidth: 2,
        paddingVertical: moderateScale(6),
        // paddingTop: 5
    },
    VechileView: {
        flexDirection: 'row',
        marginHorizontal: width * 0.04,
        marginBottom: '1%'
    },
    listText: {
        color: AppColor.textColor,
        fontSize: RFValue(14),
        fontFamily: fonts.semibold,
        marginLeft: 15,
        letterSpacing: 0.5
    },
})
export default styles