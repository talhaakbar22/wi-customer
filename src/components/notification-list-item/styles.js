import { StyleSheet } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { AppColor } from '../../constants/Colors';
import fonts from '../../constants/fonts';
// define your styles
const styles = StyleSheet.create({
    container: {
        padding: responsiveHeight(1.5),
        width: responsiveWidth(95),
        alignSelf: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        backgroundColor: AppColor.white,
        marginBottom: responsiveHeight(1.5),
        borderRadius: 10,
    },
    imageContainer: {
        borderRadius: 100,
        borderWidth: 2,
        borderColor: AppColor.defaultBackground,
        marginRight: responsiveWidth(4)
    },
    image: {
        width: responsiveWidth(15),
        height: responsiveWidth(15),
        borderRadius: 100,
        // resizeMode: 'contain'
    },
    notifIconTypeImage: {
        width: responsiveWidth(5),
        height: responsiveWidth(5),
        position: 'absolute',
        bottom: 0,
        right: -responsiveWidth(0.5),
        borderRadius: 100,
    },
    nameTextContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
        marginBottom: responsiveHeight(1)
    },
    nameText: {
        fontFamily: fonts.bold,
        fontSize: responsiveFontSize(1.75),
        color: AppColor.textColor,
        maxWidth: responsiveWidth(60),
    },
    detailText: {
        fontFamily: fonts.regular,
        fontSize: responsiveFontSize(1.75),
        color: AppColor.greyColor,
        maxWidth: responsiveWidth(60),
    },
});
export default styles
//make this component available to the app