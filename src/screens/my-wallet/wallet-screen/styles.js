import { StyleSheet, } from 'react-native';
import fonts from '../../../constants/fonts';
import { AppColor } from '../../../constants/Colors';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { headerBarMarginTop } from '../../../constants/Dimens';
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: 'white'
    },
    header: {
        marginTop: responsiveHeight(3),
    },
    flatlistContainer: {
        paddingBottom: responsiveHeight(2),
    },
});
export default styles