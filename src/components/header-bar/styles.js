import { StyleSheet, Dimensions } from "react-native";
import { headerBarMarginTop } from "../../constants/Dimens";
const { height, width } = Dimensions.get('screen')
const styles = StyleSheet.create({
    backButtonContainer: {
        flex: 0.5,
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
        marginTop: headerBarMarginTop,
        marginLeft: 20,
    },
    backButtonImage: {
        alignSelf: 'flex-start',
        height: height * 0.1,
        width: height * 0.1,
    },
    headerHiddenContainer: {
        flex: 1,
        marginTop: -(height * 0.029),
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
    },
    cardViewContainer: {
        height: 40,
        width: 40,
        justifyContent: 'center',
        marginHorizontal: width * 0.03,
    },
    userImage: {
        height: 40,
        width: 40,
    },
    nameText: {
        marginStart: "1%"
    },
    appLogo: {
        alignSelf: 'center',
        height: height * 0.12,
        marginTop: 5,
        width: width * 0.9,
    },
    // appLogo: {
    //     alignSelf: 'center',
    //     height: height * 0.12,
    //     marginTop: 5,
    //     width: width * 0.4,
    // }
})
export default styles