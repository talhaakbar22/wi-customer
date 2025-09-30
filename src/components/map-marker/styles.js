import { StyleSheet, Dimensions } from "react-native";
const { height, width } = Dimensions.get('screen')
import { AppColor } from "../../constants/Colors";
import fonts from "../../constants/fonts";
import { RFValue } from "react-native-responsive-fontsize";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
const styles = StyleSheet.create({
    container: {
        justifyContent: 'center'
    },
    markerView: {
        // backgroundColor: "white",
        height: responsiveHeight(8),
        width: responsiveWidth(50),
        // borderRadius: 5,
        paddingHorizontal: 5,
        // borderColor: AppColor.defaultBackground,
        // borderWidth: 1,
        flexDirection: "row",
        alignItems: 'flex-end',
        justifyContent: 'flex-start',
    },
    homeView: {
        alignSelf: "center",
        padding: 5,
        backgroundColor: "white",
        borderRadius: 5,
        marginLeft: 40,
    },
    homeViewDropoff: {
        // alignSelf: "center",
        padding: 5,
        backgroundColor: "white",
        borderRadius: 5,
        marginLeft: 20,
    },
    HomeText: {
        fontFamily: fonts.regular,
        fontSize: RFValue(10),
        color: "#5578A1",
    },
    imgStyle: {
        height: height * 0.1,
        width: width * 0.2,
        alignSelf: "center",
    },
    dropAddress: {
        fontFamily: fonts.medium,
        fontSize: RFValue(9),
        color: "black",
        // width: responsiveWidth(25),
    },
    imgView: {
        height: responsiveWidth(9),
        width: responsiveWidth(9),
        position: 'absolute',
        // bottom: 0,
        left: 0,
    },
    dropoffImageView: {
        height: 20,
        width: 20,
        position: 'absolute',
        // bottom: 0,
        left: 0,
    }
});
export default styles