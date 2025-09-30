import { StyleSheet, Dimensions } from "react-native";
import { AppColor } from "../../constants/Colors";
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../constants/fonts";
import { widthPercentageToDP } from "react-native-responsive-screen";
const { height, width } = Dimensions.get("screen");
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: width,
        alignItems: 'flex-start',
        paddingHorizontal: widthPercentageToDP(5),
        marginTop: 10,
    },
    hamburgerIconContainer: {
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: 'white',
        height: 40,
        width: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    pickerOpenView: {
        flexDirection: "row",
        width: width * 0.4,
        height: 40,
        // height: height * 0.06,
        borderColor: AppColor.defaultBackground,
        borderWidth: 1,
        borderRadius: 8,
        justifyContent: "center",
        backgroundColor: "white",
        alignItems: "center",
    },
    picker: {
        alignSelf: "center",
        shadowColor: "black",
        shadowOpacity: 0.5,
        shadowRadius: 5,
        shadowOffset: { width: 1, height: 1 },
        elevation: 10,
        // marginTop: 10,
    },
    pickerIn: {
        alignSelf: "center",
        borderRadius: 10,
        backgroundColor: "white",
        maxHeight: height * 0.4,
    },
    pickerOut: {
        alignSelf: "center",
        width: width * 0.3,
        elevation: 10,
        marginTop: 7,
    },

    vehicleView: {
        fontSize: RFValue(14),
        color: AppColor.defaultBackground,
        flex: 1,
        textAlign: "center",
        // textAlign: 'left',
        width: width * 0.32,
    },
    arrowImage: {
        height: 12,
        width: 12,
        marginLeft: 5,
        marginRight: 10,
    },
    pickerV: {
        shadowColor: "black",
        shadowOpacity: 0.3,
        shadowRadius: 5,
        shadowOffset: { width: 1, height: 3 },
        elevation: 0.4,
    },
    plusText: {
        left: 8,
        marginLeft: 6,
        fontSize: RFValue(14),

        color: "rgba(0,0,0,.8)",
        fontFamily: fonts.bold
    },
    AddText: {
        left: 8,
        marginLeft: 6,
        fontSize: RFValue(14),
        marginRight: 15,
    },
    flatListView: {
        height: height * 0.04,
        width: width * 0.3,
        alignSelf: "center",
        justifyContent: "center",
    },
    register: {
        fontFamily: fonts.semibold,
        marginLeft: 5,
        fontSize: RFValue(14),
        color: "rgba(0,0,0,.8)",
        paddingLeft: 10,
        marginRight: 15,
    },
    redDot: {
        backgroundColor: AppColor.globeRedColor,
        height: 8,
        width: 8,
        borderRadius: 4,
        position: 'absolute',
        top: 0,
        right: 0,
    },
});
export default styles