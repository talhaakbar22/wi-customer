import { StyleSheet, Dimensions, } from 'react-native';
const { height, width } = Dimensions.get('screen');
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    tabBar: {
        flexDirection: 'row',
        paddingTop: 10,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        padding: 16,
    },
    background: {
        flex: 1,
        backgroundColor: '#fff',
        // backgroundColor: 'white',
        // marginTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT_ANDROID : 0,
    },
    loader: {
        position: 'absolute',
        alignSelf: 'center',
        marginTop: height * 0.5,
    },
});
export default styles