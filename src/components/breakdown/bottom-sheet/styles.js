import { StyleSheet } from "react-native";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize
} from "react-native-responsive-dimensions"
import { AppColor } from "../../../constants/Colors";
import fonts from "../../../constants/fonts";
import { RFValue } from "react-native-responsive-fontsize";
const styles = StyleSheet.create({
    container: {
        paddingHorizontal: responsiveWidth(2.5),
        backgroundColor: '#F8F8FF'
    },
    buttonCancel: {
        width: responsiveWidth(90),
        borderRadius: 5,
        alignSelf: "center",
        borderRadius: 20,
        backgroundColor: AppColor.hightlightColor,
        height: responsiveHeight(6),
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
    cancelButtonText: {
        fontFamily: fonts.bold,
        color: "#fff",
        fontSize: RFValue(14),
        alignSelf: 'center',
    }
});
export default styles