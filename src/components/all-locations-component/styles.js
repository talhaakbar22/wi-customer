import {StyleSheet} from 'react-native';
import {AppColor} from '../../constants/Colors';
import fonts from '../../constants/fonts';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {RFValue} from 'react-native-responsive-fontsize';
const styles = StyleSheet.create({
  locationAllDataContainer: {
    marginTop: 5,
    flexDirection: 'row',
  },
  locationContainer: {
    flexDirection: 'row',
    marginBottom: 5,
    alignItems: 'center',
  },
  startLocationIconContainer: {
    backgroundColor: AppColor.defaultBackground,
    // borderWidth: 1,
    // borderColor: AppColor.defaultBackground,
    width: 20,
    height: 30,
    borderRadius: 40,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 5,
    // marginRight: 5
  },
  locationIconsMainContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 25,
  },
  greySmallDot: {
    height: 3,
    width: 3,
    backgroundColor: '#C8C7CC',
    borderRadius: 100,
    marginVertical: 1,
  },
  addressText: {
    color: '#717171',
    fontSize: responsiveFontSize(1.6),
    width: responsiveWidth(65),
    // borderWidth: 1,
    // lineHeight: RFValue(13),
    minHeight: responsiveFontSize(3.15),
    textAlignVertical: 'center',
    fontFamily: fonts.regular,
  },
  whiteDot: {
    height: 8,
    width: 8,
    borderRadius: 100,
    backgroundColor: 'white',
  },
  centerLocationIconContainer: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    width: 19,
    height: 29,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    // marginRight: 5
  },
  endLocationIconContainer: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    width: 19,
    height: 29,
    borderRadius: 40,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 5,
    // marginRight: 5
  },
  locationTextMainContainer: {
    justifyContent: 'space-between',
    marginLeft: 6,
  },
  blackDot: {
    height: 8,
    width: 8,
    borderRadius: 100,
    backgroundColor: 'black',
  },
  imageIconStyle: {
    width: responsiveFontSize(3.15),
    height: responsiveFontSize(3.15),
    resizeMode: 'contain',
  },
});
export default styles;
