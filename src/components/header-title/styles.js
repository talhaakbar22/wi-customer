import { Dimensions, StyleSheet, } from 'react-native';
const { height } = Dimensions.get('screen');
import { RFValue } from 'react-native-responsive-fontsize';
import { AppColor } from '../../constants/Colors';
import fonts from '../../constants/fonts';
const styles = StyleSheet.create({
    header: {
        height: 60,
        // backgroundColor: '#fff',
        flexDirection: 'row',
        alignItems: "center",
        width: '100%',
        justifyContent: 'space-between',
        padding: 10,
    },
    manageDocument: {
        fontSize: RFValue(22),
        color: AppColor.defaultBackground,
        fontFamily: fonts.bold,
    },
    backIconContainer: {
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: 'white',
        height: 40,
        width: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10
    },
})
export default styles