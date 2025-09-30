import { Dimensions, PixelRatio } from 'react-native';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { getStatusBarHeight } from 'react-native-status-bar-height';


const { fontScale } = Dimensions.get("window");
export const headerBarMarginTop = getStatusBarHeight() + responsiveHeight(2.7)
export const widthPercentageToDP = widthPercent => {
  // Convert string input to decimal number
  const elemWidth = parseFloat(widthPercent);
  return PixelRatio.roundToNearestPixel(screenWidth * elemWidth / 100);
};

export const heightPercentageToDP = heightPercent => {
  const screenHeight = Dimensions.get('window').height;
  // Convert string input to decimal number
  const elemHeight = parseFloat(heightPercent);
  return PixelRatio.roundToNearestPixel(screenHeight * elemHeight / 100);
};

export const fontSizeAccordingToScreen = size => {
  return size / fontScale
}

export const percentageAccordingToScroll = offsetX => {
  if ((offsetX / screenWidth).toString().length > 1) {
    if (offsetX < homeCardWidth) {
      return parseFloat(Math.abs((parseFloat(((offsetX - homeCardWidth) / homeCardWidth)).toFixed(1))).toFixed(1))
    } else if (offsetX > homeCardWidth) {
      var offset = Math.abs(offsetX - homeCardWidth)
      return parseFloat(Math.abs((parseFloat(((offset - homeCardWidth) / homeCardWidth)).toFixed(1))).toFixed(1))
    }
  }
}

export const screenWidth = Dimensions.get('window').width;
export const { width, height } = Dimensions.get("window")
export const homeCardWidth = screenWidth - widthPercentageToDP(30)
export const homeCardHeight = heightPercentageToDP(30)
export const chatMaxWidth = '75%'

export const scrollViewStyle = {
  height: responsiveHeight(100) - getStatusBarHeight(),
  width: responsiveWidth(100),
  flexGrow: 1
}