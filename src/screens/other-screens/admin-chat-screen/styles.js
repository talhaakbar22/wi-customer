import { Dimensions, StyleSheet, } from "react-native";
const { height, width } = Dimensions.get("screen");
import { AppColor } from "../../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../../constants/fonts";
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    mainView: {
        flex: 1,
        backgroundColor: "white",
        // marginTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT_ANDROID : 0,
    },
    headerView: {
        // backgroundColor: 'red',
        height: "10%",
        flexDirection: "row",
    },
    backCircle: {
        height: height * 0.1,
        width: height * 0.1,
        alignSelf: "center",
    },
    header: {
        textAlign: "center",
        color: AppColor.defaultBackground,
        fontSize: RFValue(22),
        marginTop: height * 0.02,
        fontFamily: fonts.softsemibold,
        marginLeft: width * 0.2,
        // alignSelf:'center'
    },
});
export default styles  