import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {RFValue} from 'react-native-responsive-fontsize';
import fonts from '../../../constants/fonts';
import {AppColor} from '../../../constants/Colors';
import {height} from '../../../constants/Dimens';
const styles = StyleSheet.create({
  rideDetailsContainer: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginTop: responsiveHeight(1),
    width: responsiveWidth(95),
    // height: height > 850 ? responsiveHeight(30) : responsiveHeight(35)
  },
  quoteStatusContainer: {
    backgroundColor: '#E8FCF1',
    borderWidth: 1,
    borderColor: '#D9F4E5',
    padding: 5,
    borderRadius: 50,
    paddingHorizontal: 15,
    alignSelf: 'flex-start',
  },
  quoteStatusText: {
    color: '#18C161',
    fontFamily: fonts.regular,
    fontSize: responsiveFontSize(1.5),
  },
  rideSubDetailsMainContainer: {
    width: responsiveWidth(95),
    paddingHorizontal: responsiveWidth(2.5),
    paddingTop: responsiveHeight(0.75),
    marginBottom: responsiveHeight(0.5),
  },
  rideSubDetailsContainer: {
    width: responsiveWidth(90),
    flexDirection: 'row',
  },
  headerHighlightedContainer: {
    backgroundColor: AppColor.defaultBackground,
    // paddingVertical: responsiveWidth(0.5),
    paddingHorizontal: responsiveWidth(1),
    borderRadius: responsiveWidth(1),
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerHighlightedTextWithVehicle: {
    color: AppColor.white,
    fontSize: RFValue(13),
    fontFamily: fonts.medium,
    marginRight: responsiveWidth(1),
  },
  headerHighlightedText: {
    color: AppColor.white,
    fontSize: RFValue(13),
    fontFamily: fonts.medium,
    backgroundColor: AppColor.defaultBackground,
    // paddingVertical: responsiveWidth(0.5),
    overflow: 'hidden',
    paddingHorizontal: responsiveWidth(1),
    borderRadius: responsiveWidth(1),
    alignSelf: 'flex-start',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  headerText: {
    color: 'black',
    fontSize: responsiveFontSize(1.85),
    fontFamily: fonts.medium,
  },
  additionalText: {
    color: '#717171',
    fontSize: responsiveFontSize(1.5),
    fontFamily: fonts.medium,
  },
  detailContainer: {
    marginTop: responsiveHeight(0.5),
    width: responsiveWidth(45),
  },
  questionContainer: {
    width: responsiveWidth(85),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(0.25),
    // marginTop: responsiveHeight(1),
  },
  imageStyle: {
    width: responsiveWidth(7),
    height: responsiveWidth(7),
    marginRight: responsiveWidth(2),
  },
  blueText: {
    color: AppColor.defaultBackground,
    fontSize: responsiveFontSize(1.5),
    fontFamily: fonts.medium,
    marginLeft: responsiveWidth(0.25),
    marginTop: -responsiveHeight(0.15),
  },
});
export default styles;
