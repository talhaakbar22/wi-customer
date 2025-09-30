import { StyleSheet, Dimensions } from "react-native";
const { width, height } = Dimensions.get('screen')
import { RFValue } from "react-native-responsive-fontsize";
const buttonWidth = width / 6;
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { AppColor } from '../../constants/Colors';
import fonts from '../../constants/fonts';

const styles = StyleSheet.create({
    modal: {
        margin: 0,
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#fff',
        width: width,
        // height: width * 1.4,
        alignItems: 'center',
        padding: 10,
        paddingVertical: 20,
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
    },
    blacktext: {
        color: 'rgba(0,0,0,.8)',
        fontFamily: fonts.bold,
        fontSize: RFValue(22),
        marginBottom: 7,
    },
    amountEnteredText: {
        color: AppColor.defaultBackground,
        marginVertical: 5,
        fontFamily: fonts.bold,
        fontSize: RFValue(22),
    },
    numbersContainer: {
        marginVertical: 25
    },
    crossButton: {
        backgroundColor: "#fff",
        borderColor: AppColor.defaultBackground,
        borderWidth: 1,
        height: buttonWidth,
        width: buttonWidth,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: Math.floor(buttonWidth),
        margin: 5,
        marginHorizontal: 20,
    },
    buttonsContainer: {
        flexDirection: 'row',
        width: width - 20,
        justifyContent: 'space-evenly',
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
    },
    selectedAmountContainer: {
        flexDirection: 'row',
        alignSelf: 'center',
        margin: 10
    },
    mainHeaderText: {
        color: 'black',
        marginVertical: 5,
        fontFamily: fonts.bold,
        textAlign: 'center',
        fontSize: RFValue(22),
    },
    timeText: {
        fontFamily: fonts.bold,
        fontSize: RFValue(18),
        // marginVertical: 5,
    },
    row: {
        flexDirection: 'row',
    },
    scrollPickerItemCotnainer: {
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.bold,
        width: responsiveWidth(85),
        height: responsiveHeight(5),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollPickerItemText: {
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.bold,
    },
    scrollPickerItemTextUnselected: {
        fontSize: RFValue(16),
        color: AppColor.buttonDisableColor,
        fontFamily: fonts.bold,
    },
    scrollPickerItemMinutesText: {
        fontSize: RFValue(16),
        color: "#9dc8fa",
        fontFamily: fonts.medium
    },
    centerColon: {
        alignSelf: "center",
        fontFamily: fonts.bold,
        fontSize: RFValue(16),
        backgroundColor: "#fff"
    }
});
export default styles