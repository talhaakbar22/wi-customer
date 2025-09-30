import { Dimensions, StyleSheet, } from 'react-native';
import { AppColor } from '../../constants/Colors'
const { height, width } = Dimensions.get('screen')
import { RFValue } from "react-native-responsive-fontsize";
import fonts from '../../constants/fonts'; 
const buttonWidth = width / 6;
const styles = StyleSheet.create({
    deleteButton: {
        height: height * 0.1,
        width: height * 0.1,
        borderRadius: height * 0.1 / 2,
        justifyContent: 'center',
        marginTop: height * 0.01,
        marginRight: width * 0.04
    },
    deleteIcon: {
        alignSelf: 'center',
        height: 30,
        width: 30,

    },
    numberButton: {
        height: height * 0.1,
        width: height * 0.1,
        borderWidth: 1,
        borderRadius: height * 0.1 / 2,
        justifyContent: 'center',
        borderColor: AppColor.defaultBackground,
        marginTop: height * 0.01,
        marginRight: width * 0.04
    },
    numberText: {
        textAlign: 'center',
        fontSize: RFValue(36),
        color: AppColor.defaultBackground,
        fontFamily: fonts.softsemibold
    },
    numbersContainer: {
        marginVertical: 25
    },
    crossButton: {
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
})
export default styles