import {Dimensions, StyleSheet, Platform} from 'react-native';
import {AppColor} from '../../../../constants/Colors';
const {height, width} = Dimensions.get('screen');
import {RFPercentage, RFValue} from 'react-native-responsive-fontsize';
import {STATUS_BAR_HEIGHT_ANDROID} from '../../../../utils/dimens';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import fonts from '../../../../constants/fonts';
import {headerBarMarginTop} from '../../../../constants/Dimens';
import {AppImages} from '../../../../assets/Images';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingVertical: headerBarMarginTop,
  },
  safeArea: {
    backgroundColor: 'white',
    // height:height,
    flex: 1,
  },
  scrollViewStyle: {
    flexGrow: 1,
    // paddingHorizontal: 20,
  },
  textInput: {
    borderBottomWidth: 1,
    borderBottomColor: AppColor.defaultBackground,
    fontSize: RFValue(16),
    color: AppColor.defaultBackground,
  },
  title: {textAlign: 'center', fontSize: 30},
  // cell: {
  //     width: 40,
  //     height: 40,
  //     lineHeight: 38,
  //     fontSize: 24,
  //     borderWidth: 2,
  //     borderColor: '#00000030',
  //     textAlign: 'center',
  // },
  // focusCell: {
  //     borderColor: '#000',
  // },

  keyboardScroll: {
    backgroundColor: 'white',
    flex: 1,
  },
  androidMargin: {
    marginTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT_ANDROID : 0,
  },
  loader: {
    position: 'absolute',
    marginTop: height * 0.4,
    alignSelf: 'center',
  },
  headerView: {
    padding: 20,
  },
  headerText: {
    color: AppColor.defaultBackground,
    fontSize: RFValue(24),
    fontFamily: fonts.semibold,
    marginTop: 30,
  },
  enterText: {
    fontSize: RFValue(14),
    marginTop: 15,
    fontFamily: fonts.medium,
  },
  phoneNumber: {
    fontSize: RFValue(16),
    marginTop: 15,
    color: AppColor.defaultBackground,
    fontFamily: fonts.semibold,
    textAlignVertical: 'center',
  },
  nextTextView: {
    flexDirection: 'row',
    // marginTop: 10,
  },
  notRecievedView: {
    flexDirection: 'row',
    marginTop: 20,
    // alignItems: 'center',
    fontFamily: fonts.semibold,
    fontSize: RFValue(14),
    // alignSelf: 'center',
    color: '#000',
  },
  resendText: {
    fontFamily: fonts.semibold,
    color: AppColor.defaultBackground,
    borderBottomColor: AppColor.defaultBackground,
    borderBottomWidth: 1,
    fontSize: RFValue(14),
    // marginBottom:responsiveHeight(30)
  },
  headerContainer: {
    marginTop: responsiveHeight(8),
  },
  root: {
    flex: 1,

    alignItems: 'center',
    justifyContent: 'center',
    // padding: 20,
  },
  codeFieldRoot: {
    marginTop: 20,
    alignSelf: 'center',
  },
  cell: {
    borderRadius: 5,
    // borderColor: AppColor.defaultBackground,
    height: 54,
    width: 50,
    // borderWidth: 1.5,
    marginRight: 5,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: RFValue(16),
    color: AppColor.defaultBackground,
    justifyContent: 'center',
    alignItems: 'center',
    lineHeight: 60,
    backgroundColor: '#F9F9F9',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  focusCell: {
    borderColor: AppColor.defaultBackground,
    borderWidth: 1.5,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  innerContainer: {
    marginHorizontal: width * 0.05,
  },
  textBody: {
    // marginBottom: responsiveHeight(2.5),
  },
  information: {
    color: '#000',
    fontSize: responsiveFontSize(2.7),
    fontFamily: fonts.medium,
    // alignSelf: 'start',
    // marginLeft:-responsiveWidth(3),
    marginTop: height * 0.04,
  },
  description: {
    fontSize: RFValue(18),
    color: 'white',
    // textAlign: 'center',
    marginTop: height * 0.09,
    fontFamily: fonts.medium,
  },
  buttonView: {
    // marginBottom: responsiveHeight(2.5),
  },
  alreadyUserText: {
    color: AppColor.textColor,
    fontSize: responsiveFontSize(1.85),
    alignSelf: 'center',
    fontFamily: fonts.medium,
    marginTop: responsiveHeight(1.5),
  },
  loginText: {
    fontFamily: fonts.bold,
  },
  appDescriptionText: {
    width: responsiveWidth(75),
    // textAlign: 'center',
    color: '#616161',
    fontSize: responsiveFontSize(1.5),
    // alignSelf: 'center',
    fontFamily: fonts.medium,
    marginLeft: responsiveWidth(1),
    marginTop: height * 0.001,
  },
  appDescriptionText2: {
    color: '#000',
    fontSize: responsiveFontSize(1.8),
    // alignSelf: 'center',
    fontFamily: fonts.medium,
    // marginLeft: -responsiveWidth(3),
    marginTop: responsiveHeight(0.2),
  },
  hamburgerIconContainer: {
    // borderWidth: 1,
    // borderColor: '#D1D1D1',
    // backgroundColor: 'white',
    height: 40,
    width: 40,
    // justifyContent: 'center',
    // alignItems: 'center',
    borderRadius: 10,
    // marginTop: -responsiveHeight(5),
    marginLeft: -responsiveWidth(5),
  },
});
export default styles;