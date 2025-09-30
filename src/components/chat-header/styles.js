import { StyleSheet, Dimensions } from "react-native";
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppColor, } from '../../constants/Colors';
import fonts from '../../constants/fonts';
const { height, width } = Dimensions.get('screen');
const styles = StyleSheet.create({
    headerView: {
        height: height * 0.1 + getStatusBarHeight(true),
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        alignItems: 'center',
        paddingTop: 10 + getStatusBarHeight(true)
    },
    header: {
        textAlign: 'center',
        color: AppColor.defaultBackground,
        fontSize: RFValue(22),
        fontFamily: fonts.semibold,
        marginLeft: width * 0.2,
    },
    backIconContainer: {
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: 'white',
        height: 40,
        width: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
});
export default styles