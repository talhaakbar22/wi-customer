// define your styles
import { StyleSheet, Dimensions } from 'react-native';
import { responsiveWidth, responsiveHeight } from 'react-native-responsive-dimensions';
import { AppColor } from '../../constants/Colors';
import fonts from '../../constants/fonts';
import { RFValue } from 'react-native-responsive-fontsize';
const { height, width } = Dimensions.get("screen")

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 32,
        backgroundColor: "white",
    },
    imageContainer: {
        width: responsiveWidth(25),
        height: responsiveWidth(25),
        resizeMode: 'contain',
        alignSelf: 'center',
        marginVertical: responsiveHeight(5),
        borderRadius: 100,
    },
    forgotView: {
        alignSelf: "flex-end",
        marginVertical: 15,
        right: 20,
    },
    forgotText: {
        color: AppColor.red,

    },
    image: {
        width: responsiveWidth(29),
        height: responsiveWidth(29),
        borderRadius: 100,
        borderWidth: 2,
        resizeMode: 'contain',
        alignSelf: 'center',
        borderColor: AppColor.defaultBackground,
    },
    inputText: {
        marginBottom: Platform.OS === "ios" ? 0 : -5,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
    },
    textInput: {
        borderBottomWidth: 1,

        paddingBottom: 0,
        borderBottomColor: AppColor.defaultBackground,
        fontSize: RFValue(16),
        color: AppColor.defaultBackground,
        fontFamily: fonts.softsemibold,
    },
    iconContainer: {
        position: 'absolute',
        bottom: -5,
        right: -15,
        backgroundColor: AppColor.defaultBackground,
        height: 35,
        width: 35,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 100,
    }
});
export default styles