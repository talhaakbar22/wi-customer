import { StyleSheet, Dimensions, } from 'react-native'
const { height, width } = Dimensions.get('screen')
import { AppColor } from '../../../constants/Colors'
import { RFValue } from 'react-native-responsive-fontsize'
import fonts from '../../../constants/fonts'
const styles = StyleSheet.create({
    iconImage: {
        height: height * 0.1,
        width: width * 0.2,
        alignSelf: 'center',
        marginTop: '5%',
    },
    pickerOpenView: {
        flexDirection: 'row',
        width: width * 0.84,
        marginLeft: -6,
        height: height * 0.05,
        borderColor: AppColor.defaultBackground,
        borderWidth: 1,
        borderRadius: 8,
        justifyContent: 'center',
        backgroundColor: 'white',
        alignItems: 'center',
        marginTop: 5
    },
    picker: {
        alignSelf: 'center',
        marginLeft: 10,
        // shadowColor: 'black',
        // shadowOpacity: 0.5,
        // shadowRadius: 5,
        // shadowOffset: { width: 1, height: 1 },
        // elevation: 10,

    },
    pickerIn: {
        alignSelf: 'center',
        width: width * .8,

    },
    pickerOut: {
        alignSelf: 'center',
        width: width * 0.8,
        borderRadius: 10,
        flexGrow: 1,
        backgroundColor: "#0000"
    },

    vehicleView: {
        fontSize: RFValue(14),
        color: AppColor.defaultBackground,
        flex: 1,
        textAlign: 'left',
        paddingLeft: 14,
    },
    arrowImage: {
        height: 12,
        width: 12,
        marginLeft: 5,
        marginRight: 10,
    },
    pickerV: {
        maxHeight: width,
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
        fontWeight: 'bold',
    },
    AddText: {
        // textAlign:'center'
        left: 8,
        marginLeft: 6,
        fontSize: RFValue(14),
        marginRight: 15,
    },
    flatListView: {
        height: height * 0.04,
        backgroundColor: 'rgba(0,0,0,.1)',
        width: "70%",
        margin: 3,
        borderRadius: 5,
        alignSelf: 'center',
        justifyContent: 'center',

    },
    register: {
        marginLeft: 5,
        fontFamily: fonts.bold,
        fontSize: RFValue(14),
        paddingLeft: 10,
        marginRight: 15,
    },
})
export default styles