import { Platform, StyleSheet } from "react-native";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import { RFValue } from "react-native-responsive-fontsize";
import { headerBarMarginTop } from "../../constants/Dimens";
const iphoneSmallScreenHeightGet = () => {
    if (Platform.OS == 'ios' && responsiveHeight(100) < 700) {
        return headerBarMarginTop + responsiveHeight(8)
    } else {
        return headerBarMarginTop + responsiveHeight(7)
    }
}
const styles = StyleSheet.create({
    container: {
        // position: 'absolute',
        // zIndex: 100,
        // right: 20,
        // top: 90,
        // height: 300,
        // marginTop: iphoneSmallScreenHeightGet(),
        // width: 100,
        alignItems: 'flex-end',
        // marginTop: headerBarMarginTop + responsiveHeight(7)
    },
    menuIconContainer: {
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: 'white',
        height: 40,
        width: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10
    },
    menuContainer: {
        position: 'absolute',
        top: 40,
        right: 0,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 10,
        width: responsiveWidth(40),
        zIndex: 3000,
        elevation: 100,
        // height: 100
    },
    menuItemContainer: {
        flexDirection: 'row',
        // justifyContent:'space-between',
        padding: 5,
        alignItems: 'center',
        height: 40
    },
    menuText: {
        color: 'black',
        fontSize: RFValue(12),
        width: responsiveWidth(30),
        marginLeft: responsiveWidth(1)
    },
});
export default styles