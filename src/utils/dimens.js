import { Dimensions, StatusBar } from "react-native";


const { height} = Dimensions.get('screen')

export const STATUS_BAR_HEIGHT_ANDROID = Platform.OS === 'ios' ? 0 : StatusBar.currentHeight + height * 0.001