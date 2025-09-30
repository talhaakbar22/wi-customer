import { View, Text, StyleSheet } from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import { AppColor } from '../../constants/Colors';
import { headerBarMarginTop } from '../../constants/Dimens';
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ECECEC',
    },
    headerContainer: {
        // marginTop: headerBarMarginTop,
        // zIndex: 100,
    },
    flatListContainer: {
        paddingBottom: headerBarMarginTop + responsiveHeight(5)
    },
    itemSeperator: {
        marginVertical: responsiveHeight(0.5),
    },
});
export default styles