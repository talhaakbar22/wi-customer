import { StyleSheet, Dimensions, Platform } from 'react-native'
import { responsiveHeight, responsiveWidth, responsiveFontSize } from 'react-native-responsive-dimensions'
import { AppColor } from '../../../constants/Colors';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFValue } from "react-native-responsive-fontsize";
import fonts from '../../../constants/fonts';
const { height } = Dimensions.get('screen')
const styles = StyleSheet.create({
    scrollViewContainer: {
        flexGrow: 1,
        height: responsiveHeight(100),
        width: responsiveWidth(100),
        backgroundColor: 'white',
    },
    container: {
        flex: 1,
        backgroundColor: 'white',
        paddingVertical: 15,
        // paddingTop: responsiveHeight(20)
    },
    headerContainer: {
        // position: 'absolute',
        // top: 30,
        left: 0,
        right: 0,
        // top: height * 0.03
        backgroundColor: 'white',
        paddingTop: responsiveHeight(1),
        marginBottom: responsiveHeight(0),
        backgroundColor: 'white',
    },
    header: {
        color: 'black',
        fontFamily: fonts.bold,
        // fontWeight: 'bold',
        fontSize: responsiveFontSize(2.5),
        // paddingTop: 15,
        alignSelf: 'center',
        textAlign: 'center'
    },
    buttonContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center'
    },
    buttonCancel: {
        width: Dimensions.get('window').width - 40,
        borderRadius: 5,
        alignSelf: "center",
        borderRadius: 40,
        backgroundColor: AppColor.hightlightColor,
        height: hp(5),
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,

        elevation: 6,
    },
    buttonText: {
        color: "#fff",
        fontFamily: fonts.bold,
        fontSize: RFValue(14)
    },
    flatlistContainer: {
        paddingVertical: responsiveHeight(1.5),
        maxHeight: responsiveHeight(Platform.OS == 'android' ? 70 : 55),
    },
    itemContainer: {
        width: responsiveWidth(90),
        alignSelf: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        elevation: 5,
        shadowColor: 'grey',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        padding: responsiveWidth(2.5),
        backgroundColor: AppColor.white,
        marginBottom: responsiveHeight(1),
    },
    rideIdText: {
        color: AppColor.textColor,
        fontSize: responsiveFontSize(2),
        fontFamily: fonts.semibold,
    },
    DetailsText: {
        color: 'grey',
        fontSize: responsiveFontSize(1.75),
        fontFamily: fonts.semibold,
    },
    timeText: {
        color: 'grey',
        fontSize: responsiveFontSize(1.35),
        fontFamily: fonts.regular,
        marginTop: responsiveHeight(5)
    },
    detailContainer: {
        width: responsiveWidth(60),
    },
    outerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});

export default styles