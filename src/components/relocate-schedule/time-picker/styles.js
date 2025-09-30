import { StyleSheet } from "react-native";
// define your styles
import { RFValue } from "react-native-responsive-fontsize";
import { AppColor } from "../../../constants/Colors";
import fonts from "../../../constants/fonts";
import { width } from "../../../constants/Dimens";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
const styles = StyleSheet.create({
    modal: {
        margin: 0,
        justifyContent: 'flex-end',
    },
    container: {
        width: '100%',
        position: 'absolute',
        flex: 1,
        bottom: 0,
        backgroundColor: '#F8F8FF',
        opacity: 0.97,
        borderTopWidth: 0,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.37,
        shadowRadius: 7.49,
        elevation: 12,
        zIndex: 10,
        padding: 20
    },
    enteredAmount: {
        textAlign: 'center',
        fontSize: RFValue(16),
        fontFamily: fonts.bold,
        marginTop: 5,
        color: AppColor.defaultBackground,
    },
    currencyText: {
        fontSize: RFValue(36),
    },
    editAmountContainer: {
        flexDirection: 'row',
        alignSelf: 'center',
    },
    editAmountIcon: {
        height: 12,
        width: 12,
        marginLeft: 15,
        marginTop: 15,
    },
    amountText: {
        textAlign: 'center',
        fontSize: RFValue(48),
        fontFamily: fonts.light,
        // marginTop: 15,
        color: AppColor.defaultBackground,
    },
    enterAmountHeader: {
        color: AppColor.textColor,
        textAlign: 'center',
        fontSize: RFValue(16),
        fontFamily: fonts.bold,
        marginVertical: 10,
    },
    datePickerContainer: {
        alignSelf: 'center',
        padding: 15,
        borderRadius: 20,
        backgroundColor: 'white',
        marginVertical: 5,
    },
    datePicker: {
        backgroundColor: 'white',
    },
    buttonsContainer: {
        flexDirection: 'row',
        width: width - 20,
        justifyContent: 'space-evenly',
        marginTop: 5,
    },
    buttonLeft: {
        height: responsiveHeight(6),
        width: responsiveWidth(40),
        backgroundColor: 'white',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonRight: {
        height: responsiveHeight(6),
        width: responsiveWidth(40),
        backgroundColor: AppColor.defaultBackground,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    hightlighttext: {
        color: AppColor.defaultBackground,
        fontFamily: fonts.bold,
        fontSize: 15,
    },
    cancelButtonText: {
        color: '#575757',
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
    },
    nextButtonText: {
        color: 'white',
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
    }
});
export default styles