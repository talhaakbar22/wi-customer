import { Dimensions, StyleSheet, } from "react-native";
import { AppColor } from "../../../constants/Colors";
const { height, width } = Dimensions.get("screen");
import { RFValue } from "react-native-responsive-fontsize";
import fonts from "../../../constants/fonts";
import { headerBarMarginTop } from "../../../constants/Dimens";
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppColor.white,
    },
    mapButton: {
        width: 40,
        height: 40,
        borderRadius: 50,
        backgroundColor: 'rgba(253, 253, 253, 0.9)',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        alignSelf: "flex-end",
        opacity: 1,
        zIndex: 1000,
        top: height * 0.05,
        right: 10,
        position: "absolute",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 7,
        },
        shadowOpacity: 0.43,
        shadowRadius: 9.51,
        elevation: 15,
    },
    map: {
        width: width,
    },
    drawerIcon: {
        position: "absolute",
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        marginLeft: 10,
    },
    picker: {
        alignSelf: "center",
        // marginLeft: width * 0.15,
        shadowColor: "black",
        shadowOpacity: 0.5,
        shadowRadius: 5,
        shadowOffset: { width: 1, height: 1 },
        elevation: 10,
        marginTop: 10,
    },
    pickerOut: {
        alignSelf: "center",
        width: width * 0.3,
        // marginLeft: width * 0.15,
        elevation: 10,
        marginTop: 7,
    },
    pickerTextView: {
        height: height * 0.06,
        width: width * 0.3,
        alignSelf: "center",
        justifyContent: "center",
    },
    pickerText: {
        marginLeft: 5,
        fontSize: RFValue(14),
    },
    pickerIn: {
        alignSelf: "center",
        borderRadius: 10,
        backgroundColor: "white",
        maxHeight: height * 0.4,
    },
    currentLocation: {
        position: "absolute",
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
        right: -width * 0.3,
    },
    listText: {
        color: AppColor.textColor,
        fontSize: RFValue(12),
        fontFamily: fonts.medium,
        marginLeft: 15,
    },
    showMain: {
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

        paddingBottom: 17,
    },
    loader: {
        position: "absolute",
        zIndex: 5555555,
        alignSelf: "center",
        backgroundColor: "rgba(0,0,0,.6)",
        padding: 25,
        borderRadius: 10,
        marginTop: height * 0.45,
    },
    modalView: {
        flexDirection: "row",
        alignSelf: "center",
        height: height * 0.1,
        backgroundColor: "white",
        borderRadius: 15,
        width: width * 0.8,
        justifyContent: "center",
        alignItems: "center",
        marginTop: height * 0.36,
    },
    modalText: {
        fontSize: 17,
        marginLeft: 5,
    },
    shadowBox: {
        backgroundColor: "white",
        height: height * 0.07,
        width: height * 0.25,
        borderRadius: 8,
        borderColor: AppColor.defaultBackground,
        borderWidth: 1,
        flexDirection: "row",
        // justifyContent:'center'
    },
    imgView: {
        height: 20,
        width: 20,
        alignSelf: "center",
        // marginTop: -15
    },
    addressView: {
        alignSelf: "center",
        paddingLeft: 10,
        // flex: 1
    },
    HereText: {
        fontFamily: fonts.regular,
        fontSize: RFValue(10),
        color: AppColor.defaultBackground,
        // textAlign: 'center'
    },
    pickAddress: {
        fontFamily: fonts.softsemibold,
        fontSize: RFValue(12),
        color: "black",
        width: height * 0.2,
    },
    markerView: {
        backgroundColor: "white",
        height: height * 0.05,
        width: height * 0.20,
        borderRadius: 5,
        paddingHorizontal: 5,
        borderColor: "rgba(74, 144, 226, .3)",
        borderWidth: .55,
        flexDirection: "row",
    },
    homeView: {
        alignSelf: "center",
        padding: 5,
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
        width: height * 0.15,
    },
    mainView: {
        // height: 50,
        // width: "67%",
        backgroundColor: "transparent",
        position: "absolute",
        justifyContent: "space-between",
        flexDirection: "row",
        // marginTop: height * 0.03,
        marginTop: headerBarMarginTop,
    },
    iconImage: {
        height: height * 0.1,
        width: width * 0.2,
        alignSelf: "center",
        marginTop: "5%",
    },
    pickerOpenView: {
        // flex:1,
        // alignSelf: 'center',
        flexDirection: "row",
        // justifyContent: 'space-between',
        width: width * 0.3,
        height: height * 0.06,
        borderColor: AppColor.defaultBackground,
        borderWidth: 1,
        borderRadius: 8,
        justifyContent: "center",
        backgroundColor: "white",
        alignItems: "center",
    },
    vehicleView: {
        fontSize: RFValue(14),
        color: AppColor.defaultBackground,
        flex: 1,
        textAlign: "left",
        paddingLeft: 14,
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
        // textAlign:'center'
        left: 8,
        marginLeft: 6,
        fontSize: RFValue(14),
        fontWeight: "bold",
    },
    AddText: {
        // textAlign:'center'
        left: 8,
        marginLeft: 6,
        fontSize: RFValue(14),
        marginRight: 15,
    },
    flatListView: {
        height: height * 0.06,
        // backgroundColor: 'white',
        width: width * 0.3,
        alignSelf: "center",
        justifyContent: "center",
    },
    register: {
        // textAlign:'center'
        marginLeft: 5,
        fontSize: RFValue(14),
        paddingLeft: 10,
        marginRight: 15,
    },

});
export default styles