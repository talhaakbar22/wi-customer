import { StyleSheet } from 'react-native';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppColor } from '../../../constants/Colors';
import fonts from '../../../constants/fonts';
const styles = StyleSheet.create({
    container: {
        width: responsiveWidth(80),
        alignSelf: 'flex-start',
        paddingHorizontal: responsiveWidth(2.5),
        paddingVertical: responsiveHeight(2.5),
        backgroundColor: AppColor.white,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        borderRadius: 15,
        marginVertical: responsiveHeight(1.5),
        marginLeft: responsiveWidth(10)
    },
    headerText: {
        color: 'black',
        fontSize: RFValue(14),
        fontFamily: fonts.medium
    },
    reasonText: {
        color: "#717171",
        fontSize: RFValue(13),
        fontFamily: fonts.medium,
        marginVertical: responsiveHeight(2),
    },
    timeDetailsMainContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: responsiveHeight(2),
    },
    timeDetailsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginLeft: responsiveWidth(2.5),
    },
    timeText: {
        color: '#717171',
        fontSize: RFValue(12),
        fontFamily: fonts.regular,
        maxWidth: responsiveWidth(30),
        textAlign: 'center',
        marginLeft: 5
    },
    buttonsContainer: {
        flexDirection: 'row',
        width: responsiveWidth(75),
        justifyContent: 'space-evenly',
    },
    buttonLeft: {
        height: responsiveHeight(5),
        width: responsiveWidth(32.5),
        backgroundColor: 'white',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonRight: {
        height: responsiveHeight(5),
        width: responsiveWidth(32.5),
        backgroundColor: AppColor.defaultBackground,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    leftButtonText: {
        color: '#575757',
        fontSize: RFValue(15),
        fontFamily: fonts.semibold,
    },
    rightButtonText: {
        color: 'white',
        fontSize: RFValue(15),
        fontFamily: fonts.semibold,
    },
});
export default styles