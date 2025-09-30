import { StyleSheet } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { AppColor } from '../../../constants/Colors';
import fonts from '../../../constants/fonts';

const styles = StyleSheet.create({
    container: {
        width: responsiveWidth(90),
        height: responsiveHeight(12),
        position: 'absolute',
        marginTop: responsiveHeight(15),
        borderRadius: 10,
        backgroundColor: AppColor.white,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        alignSelf: 'center',
        paddingHorizontal: responsiveWidth(5),
        paddingVertical: responsiveHeight(1.5),
        zIndex: 50,
    },
    headerText: {
        fontSize: responsiveFontSize(2),
        color: AppColor.textColor,
        fontFamily: fonts.semibold,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: responsiveHeight(.75),
    },
    timeText: {
        backgroundColor: 'rgba(73, 144, 226, 0.14)',
        paddingHorizontal: responsiveWidth(3),
        paddingVertical: responsiveWidth(1.5),
        color: AppColor.defaultBackground,
        borderRadius: 5,
    },
    customerDetailsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        width: responsiveWidth(35)
    },
    blueText: {
        color: AppColor.defaultBackground,
        fontSize: responsiveFontSize(1.75),
        fontFamily: fonts.bold,
        marginRight: 5
    },
    vehicleMakeAndModelText: {
        maxWidth: responsiveWidth(25),
    },
    registrationDetailText: {
        color: AppColor.white,
        fontSize: responsiveFontSize(1.5),
        fontFamily: fonts.medium,
        marginRight: 5,
        backgroundColor: 'rgba(0,0,0,0.35)',
        borderRadius: 5,
        paddingHorizontal: 5,
        maxWidth: responsiveWidth(15)
    },
    locationText: {
        color: AppColor.textColor,
        fontSize: responsiveFontSize(1.25),
        fontFamily: fonts.medium,
        maxWidth: responsiveWidth(28),
    },
    carouselMainContainer: {
        width: responsiveWidth(95),
        height: responsiveHeight(25),
        position: 'absolute',
        marginTop: responsiveHeight(15),
        // elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        alignSelf: 'center',
        zIndex: 50,
    },
    carouselPaginationContainer: {
        backgroundColor: 'rgba(0,0,0,0.5)',
        maxWidth: responsiveWidth(30),
        borderRadius: 100,
        alignSelf: 'center',
        paddingVertical: 10,
        top: -responsiveHeight(8),
        paddingHorizontal: responsiveWidth(2),
        // height: responsiveHeight(3)
    },
    carouselPaginationDotStyle: {
        width: responsiveWidth(2),
        height: responsiveWidth(2),
        borderRadius: 5,
        // marginHorizontal: -responsiveWidth(0.5),
        backgroundColor: AppColor.white,
    },
    flatListContainer: {
        // width: responsiveWidth(95),
        // // height: responsiveHeight(15),
        // // position: 'absolute',
        // // marginTop: responsiveHeight(15),
        // elevation: 5,
        // shadowColor: '#000',
        // shadowOffset: { width: 1, height: 1 },
        // shadowOpacity: 0.1,
        // shadowRadius: 5,
        // alignSelf: 'center',
        // zIndex: 100,
    },
    flatListItemContainer: {
        width: responsiveWidth(90),
        height: responsiveHeight(12),
        borderRadius: 10,
        backgroundColor: AppColor.white,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        alignSelf: 'center',
        paddingHorizontal: responsiveWidth(5),
        paddingVertical: responsiveHeight(1.5),
        zIndex: 100,
        // marginHorizontal: responsiveWidth(2.5)
    },
    hourAwayContainer: {
        borderWidth: 1.5,
        borderColor: "#FFC006",
        backgroundColor: '#FFFBF2'
    },
    timePassedContainer: {
        borderWidth: 1.5,
        borderColor: "#FF0F19",
        backgroundColor: '#fff0f2'
    },
})
export default styles