// define your styles
import { StyleSheet } from 'react-native';
import { responsiveWidth, responsiveHeight } from 'react-native-responsive-dimensions';
import { AppColor } from '../../constants/Colors';
import fonts from '../../constants/fonts';
import { RFValue } from 'react-native-responsive-fontsize';
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
    },
    image: {
        width: responsiveWidth(25),
        height: responsiveWidth(25),
        resizeMode: 'contain',
        alignSelf: 'center',
        marginVertical: responsiveHeight(5),
        borderRadius: 100,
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
    }
});
export default styles