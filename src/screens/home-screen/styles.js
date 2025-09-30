import { Dimensions, StyleSheet, } from "react-native";
import { AppColor } from "../../constants/Colors";
const { height, width } = Dimensions.get("screen");
import { RFValue } from "react-native-responsive-fontsize";
import { verticalScale } from 'react-native-size-matters'
import fonts from '../../constants/fonts'
import { responsiveFontSize, responsiveWidth } from "react-native-responsive-dimensions";
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
    },
    map: {
        width: width,
    },
    information: {
        color: AppColor.defaultBackground,
        fontSize: responsiveFontSize(2.5),
        fontFamily: fonts.medium,
        textAlign: 'center',
        // marginHorizontal:responsiveWidth(3),
        // margin: 0,
    },
    description: {
        color: "#616161",
        fontSize: responsiveFontSize(1.4),
        fontFamily: fonts.medium,
        textAlign: 'center',
        marginHorizontal:responsiveWidth(4),
        marginVertical:responsiveWidth(2),

    },
    businessText: {
        color: AppColor.defaultBackground,
        fontSize: RFValue(16),
        fontFamily: fonts.semibold,
        letterSpacing: 0.5
    },
    bottomSheetContainer: {
        position: "absolute",
        width: width,
        backgroundColor: "#fcfcfc",
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopColor: "#eeeeee",
        shadowColor: "#000000",
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 15.0,
        elevation: 1,
        bottom: 0,
        opacity: 5,
        zIndex: 2000,
        paddingBottom: 17,
    },
    bottomSheetNameText: {
        color: AppColor.textColor,
        fontSize: RFValue(16),
        fontFamily: fonts.bold,
        textAlign: "center",
        margin: height * 0.03,
    },
    buttonsContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginBottom: 15,
        marginLeft: 20,
        marginRight: 20,
    },
    mainView: {
        backgroundColor: "#0000",
        position: "absolute",
        justifyContent: "space-between",
        flexDirection: "row",
        zIndex:100
    },
    RideInProgress: {
        position: "absolute",
        backgroundColor: "#fff",
        width: width - 20,
        borderRadius: 10,
        elevation: 10,
        padding: verticalScale(10),
        alignSelf: "center",
        top: verticalScale(150),
    },
    RideInProgressButton: {
        width: width - verticalScale(40),
        marginTop: verticalScale(5),
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center",
        height: verticalScale(40),
        backgroundColor: AppColor.defaultBackground
    }
});
export default styles