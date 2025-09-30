import {StyleSheet} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import fonts from '../../../constants/fonts';
import {AppColor} from '../../../constants/Colors';
import {scale, verticalScale} from 'react-native-size-matters';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
const styles = StyleSheet.create({
  quoteItemContainer: {
    width: responsiveWidth(90),
    backgroundColor: AppColor.white,
    borderRadius: 15,
    padding: responsiveWidth(2.5),
    // elevation: 5,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    alignSelf: 'center',
    marginBottom: responsiveHeight(1),
  },
  customerDetailsMainContainer: {
    backgroundColor: 'white',

    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  customerDetailsMainContainer2: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'space-between',
    // flexDirection: 'row'
  },
  customerDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  customerImageAndNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '55%',
  },
  customerImage: {
    height: responsiveWidth(15),
    width: responsiveWidth(15),
    borderRadius: 100,
    resizeMode: 'cover',
    marginRight: 10,
  },
  additionalText: {
    color: '#717171',
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
  },
  timeText: {
    color: '#717171',
    fontSize: RFValue(13),
    fontFamily: fonts.regular,

    maxWidth: responsiveWidth(40),
    textAlign: 'center',
    marginLeft: 5,
  },
  timeTextDate: {
    color: '#717171',
    fontSize: RFValue(11.3),
    fontFamily: fonts.regular,
    maxWidth: responsiveWidth(40),
    textAlign: 'center',
    marginLeft: 5,
    marginTop: 0,
  },
  timeText2: {
    color: '#000',
    fontSize: RFValue(14),
    fontFamily: fonts.medium,
    maxWidth: responsiveWidth(30),
    textAlign: 'center',
    marginVertical: 8,
  },
  driverNameText: {
    color: 'black',
    fontSize: RFValue(14),
    fontFamily: fonts.medium,
  },
  blueText: {
    color: AppColor.defaultBackground,
    fontSize: RFValue(18),
    fontFamily: fonts.bold,
  },
  blueText2: {
    color: AppColor.defaultBackground,
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
  },
  priceEtaContainer: {
    alignItems: 'center',
  },
  gretTextLineCut: {
    color: AppColor.buttonDisableColor,
    fontSize: RFValue(22),
    fontFamily: fonts.bold,
    textDecorationLine: 'line-through',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(1.5),
  },
  buttonLeft: {
    height: responsiveHeight(6),
    width: responsiveWidth(39),
    backgroundColor: 'white',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRight: {
    height: responsiveHeight(6),
    width: responsiveWidth(39),
    backgroundColor: AppColor.defaultBackground,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#575757',
    fontSize: RFValue(14),
    fontFamily: fonts.bold,
  },
  nextButtonText: {
    color: 'white',
    fontSize: RFValue(14),
    fontFamily: fonts.bold,
  },
  loader: {
    height: responsiveHeight(7.5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupText: {
    // color: AppColor.textColor,
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
    padding: scale(8),
    letterSpacing: 0.5,
  },
});
export default styles;
