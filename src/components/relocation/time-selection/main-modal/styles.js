import { StyleSheet } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { scale } from "react-native-size-matters";
import { AppColor } from "../../../../constants/Colors";
import { width } from "../../../../constants/Dimens";
import fonts from "../../../../constants/fonts";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

// define your styles
const styles = StyleSheet.create({
    showMain: {
        position: "absolute",
        width: width,
        flex: 1,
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
        padding: 15,
        paddingBottom: 17,
    },
    pickTimeHeader: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        marginTop: 8,
        paddingBottom: 5,
        borderBottomColor: "rgba(0,0,0,.1)",
        borderBottomWidth: 1,
    },
    nowLaterButtonContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    radioButtonContainer: {
        flexDirection: "row",
        backgroundColor: "#0000",
        paddingRight: 10,
        paddingVertical: 10
    },
    radioButtonTitleText: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        marginHorizontal: 10,
        marginTop: -2,
    },
    radioButtonTitleText2: {
        color: "#e0e0e0",
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        marginHorizontal: 10,
        marginTop: -2,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
    },
    dateTimePickerButton: {
        width: width / 2 + 20,
        height: 40,
        justifyContent: "space-between",
        paddingHorizontal: 5,
        borderRadius: 5,
        marginVertical: 5,
        flexDirection: "row",
        alignItems: "center",
        borderColor: AppColor.hightlightColor,
        borderWidth: 1,
    },
    dropoffHeader: {
        color: AppColor.greyColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        marginTop: 8,
        marginVertical: 5,
    },
    etaContainer: {
        flexDirection: "row",
        height: 30,
        justifyContent: "flex-start",
        alignItems: "center"
    },
    poweredByText: {
        fontFamily: fonts.medium,
        fontSize: 12,
        textAlignVertical: "center",
        textAlign: "center",
        marginLeft: scale(20),
    },
    container: {
        height: 14,
        width: 14,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#e0e0e0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    nextButton: {
        width: responsiveWidth(90),
        height: responsiveHeight(6),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        backgroundColor: "gray",
        marginVertical: 5,
        marginTop: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,
        elevation: 6,
    },
    nextButtonText: {
        fontFamily: fonts.bold,
        color: "#fff",
        fontSize: RFValue(14),
        alignSelf: 'center',
    },
    googleImage: {
        width: 30,
        height: 30,
        marginLeft: scale(5),
        resizeMode: "contain"
    },
    hightlighttext: {
        color: AppColor.hightlightColor,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
    },
});

//make this component available to the app
export default styles