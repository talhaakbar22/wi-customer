import { StyleSheet, Dimensions } from "react-native";
import fonts from "../../constants/fonts";
import { AppColor } from "../../constants/Colors";
const screen = Dimensions.get("window")
const buttonWidth = screen.width / 6
const styles = StyleSheet.create({
    text: {
        color: "#fff",
        fontSize: 25
    },
    textSecondary: {
        color: "#060606"
    },
    button: {
        backgroundColor: "#fff",
        borderColor: AppColor.defaultBackground,
        borderWidth: 1,
        height: buttonWidth,
        width: buttonWidth,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: Math.floor(buttonWidth),
        margin: 5,
        marginHorizontal: 20,
    },
    buttonText: {
        color: AppColor.defaultBackground,
        fontFamily: fonts.bold,
        fontSize: 30,
    }
})
export default styles