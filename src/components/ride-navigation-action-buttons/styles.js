import { StyleSheet, Dimensions, } from 'react-native'
import { AppColor } from "../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from '../../constants/fonts';
const { height, width } = Dimensions.get("screen")
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize
} from "react-native-responsive-dimensions"
const styles = StyleSheet.create({
    mainview: {
        flexDirection: "row",
        width: width - 70,
        alignSelf: "center",
        height: responsiveHeight(5.5),
        justifyContent: "space-between",
    },
    button: {
        width: width / 2.5,
        borderRadius: 5,
        borderWidth: 2,
        backgroundColor: "#fff",
        borderColor: AppColor.defaultBackground,
        height: responsiveHeight(5.5),
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    buttonImage: {
        width: RFValue(15),
        height: RFValue(20),
        resizeMode: "contain"
    },
    buttonText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(14),
        fontFamily: fonts.bold,
        marginLeft: RFValue(5)
    }
});
export default styles