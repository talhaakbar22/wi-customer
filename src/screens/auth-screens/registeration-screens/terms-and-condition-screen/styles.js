import { ScrollView, Text, StyleSheet, View } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import fonts from '../../../../constants/fonts';
import { responsiveHeight, responsiveWidth, responsiveFontSize } from 'react-native-responsive-dimensions'

const styles = StyleSheet.create({
    scrollViewContainer: {
        flexGrow: 1,
        backgroundColor: 'white',
        // paddingHorizontal: 20
    },
    container: {
        flex: 1,
        backgroundColor: 'white',
        paddingVertical: 15,
        // justifyContent: 'center'
    },
    headerContainer: {
        // position: 'absolute',
        // top: 30,
        // left: 0,
        // right: 0
    },
    headertext: {
        fontFamily: fonts.bold,
        textAlign: "left",
        fontSize: RFValue(14)
    },
    text: {
        fontFamily: fonts.medium,
        fontSize: RFValue(12),
        marginBottom: 10

    },
    parag: {
        color: 'black',
        fontFamily: fonts.regular,
        // width: responsiveWidth(90),
        // fontWeight: 'bold',
        fontSize: responsiveFontSize(2),
        // padding: 15,
        paddingLeft: 15,
        paddingRight: 15,
        // alignSelf: 'center',
        // textAlign: 'center'
    },
    header: {
        color: 'black',
        fontFamily: fonts.bold,
        // width: responsiveWidth(90),
        // fontWeight: 'bold',
        fontSize: responsiveFontSize(3),
        padding: 10,
        // alignSelf: 'center',
        // textAlign: 'center'
    },
})
export default styles