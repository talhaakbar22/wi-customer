import { StyleSheet, Dimensions } from "react-native"
import { RFValue } from "react-native-responsive-fontsize";
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions'
import { AppColor } from "../../../../constants/Colors";
import fonts from '../../../../constants/fonts';
import { responsiveHeight } from "react-native-responsive-dimensions";

const width = Dimensions.get('window').width
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        backgroundColor: AppColor.white,
        // backgroundColor: 'rgba(0,0,0,.02)',
        justifyContent: 'space-between'
    },
    headerContainer: {
        width: width,
        alignItems: 'center'
    },
    acceptedImage: {
        width: responsiveWidth(40),
        height: responsiveWidth(40),
        resizeMode: 'cover'
    },
    headertext: {
        color: AppColor.textColor,
        // color: '#4A90E2',
        fontSize: responsiveFontSize(3.5),
        marginVertical: 20,
        fontFamily: fonts.bold,
        textAlign: 'center',
        width: width - 40
    },
    buttonContainer: {
        width: responsiveWidth(90),
        height: responsiveHeight(6),
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#4A90E2',
        marginTop: 10
    },
    buttonText: {
        fontFamily: fonts.bold,
        color: "#fff",
        fontSize: RFValue(14),
        alignSelf: 'center',
    },
    trackText: {
        // color: '#333333',
        color: 'grey',
        fontSize: responsiveFontSize(1.75),
        fontFamily: fonts.regular,
        textAlign: 'center',
        width: responsiveWidth(80)
    },
});
export default styles