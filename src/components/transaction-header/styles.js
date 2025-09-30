import { StyleSheet, } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { AppColor } from '../../constants/Colors';
import fonts from '../../constants/fonts';
const styles = StyleSheet.create({
    mainView: {
        paddingVertical: responsiveHeight(1.5),
        width: responsiveWidth(90),
        alignItems: 'center',
        paddingHorizontal: 10,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignSelf: 'center',
        backgroundColor: AppColor.white,
        shadowColor: '#000',
        shadowOffset: {
            height: 0,
            width: 0
        },
        shadowOpacity: 0.3,
        shadowRadius: 2,
        elevation: 5,
        borderRadius: 10,
        marginBottom: responsiveHeight(1)
    },
    customerNameDetailContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarContainer: {
        height: responsiveHeight(8),
        width: responsiveHeight(8),
        alignSelf: 'center',
        backgroundColor: '#E5E5E5',
        marginLeft: 8,
    },
    nameText: {
        fontFamily: fonts.bold,
        fontSize: responsiveFontSize(2),
        color: AppColor.textColor,
        fontWeight: 'bold',
    },
    nameContainer: {
        marginLeft: responsiveWidth(2),
    },
    helloText: {
        fontFamily: fonts.medium,
        color: '#575757',
        fontSize: responsiveFontSize(1.5)
    },
    balanceHeader: {
        fontFamily: fonts.bold,
        textAlign: 'right',
        color: 'rgba(0,0,0,.6)',
    },
    balanceText: {
        fontFamily: fonts.bold,
        fontSize: responsiveFontSize(2),
        color: AppColor.textColor,
        textAlign: 'right',
    },
});

export default styles