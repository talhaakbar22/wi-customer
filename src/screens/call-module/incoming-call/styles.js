import { StyleSheet } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { AppColor } from '../../../constants/Colors';
import { headerBarMarginTop, width } from '../../../constants/Dimens';
import fonts from '../../../constants/fonts';
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: headerBarMarginTop,
        paddingHorizontal: responsiveWidth(5),
        alignItems: 'center',
    },
    nameText: {
        fontSize: responsiveFontSize(2.5),
        marginVertical: responsiveHeight(1),
        fontFamily: fonts.bold,
    },
    ringingText: {
        fontSize: responsiveFontSize(2),
        marginVertical: responsiveHeight(1),
        fontFamily: fonts.semibold,
    },
    bottomSheet: {
        position: 'absolute',
        bottom: responsiveHeight(10),
        width: width,
        // backgroundColor: 'grey',
        // opacity: 0.7,
        paddingHorizontal: responsiveWidth(5),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: responsiveHeight(3),
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
    },
    endCallButtonContainer: {
        padding: responsiveWidth(3),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'red',
        borderRadius: 100,
        borderWidth: 1,
        borderColor: 'red',
    },
    startCallButtonContainer: {
        padding: responsiveWidth(3),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'green',
        borderRadius: 100,
        borderWidth: 1,
        borderColor: 'green',
    },
    micButtonContainer: {
        padding: responsiveWidth(3),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'grey',
        borderWidth: 1,
        borderColor: AppColor.buttonDisableColor,
        borderRadius: 100,
    },
});
export default styles