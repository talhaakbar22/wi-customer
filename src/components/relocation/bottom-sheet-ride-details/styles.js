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
    // height: height > 850 ? responsiveHeight(30) : responsiveHeight(40)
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
  },
  questionAnswerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(0.75),
  },
  iconImage: {
    height: responsiveWidth(6),
    width: responsiveWidth(6),
    marginHorizontal: 5,
    resizeMode: 'contain',
    // marginTop: -20,
  },
  bluetext: {
    fontSize: RFValue(14),
    fontFamily: fonts.medium,
    width: '48%',
    color: AppColor.defaultBackground,
    textAlign: 'left',
    letterSpacing: 0.5,
  },
  timeText: {
    color: '#717171',
    fontSize: RFValue(12),
    width: responsiveWidth(65),
    // borderWidth: 1,
    lineHeight: RFValue(13),
    minHeight: 30,
    textAlignVertical: 'center',
    fontFamily: fonts.regular,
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
    fontSize: responsiveFontSize(1.6),
    fontFamily: fonts.medium,
    borderWidth: 1,
    borderColor: AppColor.white,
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
  },
  additionalNotesContainer: {
    width: responsiveWidth(85),
    alignSelf: 'center',
  },
  divider: {
    width: responsiveWidth(95),
    marginLeft: -responsiveWidth(2.5),
  },
  showMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: responsiveHeight(0.25),
  },
  showMore: {
    color: '#717171',
    fontSize: RFValue(12),
    fontFamily: fonts.semibold,
    marginRight: responsiveWidth(1.5),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: responsiveWidth(72.5),
    alignSelf: 'center',
  },
  steeringWheelTurnContainer: {
    flexDirection: 'row',
    // height: verticalScale(55),
    alignItems: 'center',
    // borderBottomColor: "#F1F1F5",
    // borderBottomWidth: 2,
  },
  steeringWheelTurnText: {
    fontSize: RFValue(12),
    fontFamily: fonts.medium,
    letterSpacing: 0.5,
  },
  steeringWheelTurnAnswerText: {
    fontSize: responsiveFontSize(1.75),
    fontFamily: fonts.bold,
    // textAlign: "center",
    color: '#4E4E4E',
    letterSpacing: 0.5,
  },
  titlesubtitleview: {
    width: '100%',
    flexDirection: 'column',

    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  titleText: {
    fontFamily: fonts.medium,
    fontSize: RFValue(14),
    color: '#1E2432',
  },
  gretTextLineCut: {
    color: AppColor.buttonDisableColor,
    fontSize: RFValue(22),
    fontFamily: fonts.bold,
    textDecorationLine: 'line-through',
  },
});
export default styles;
