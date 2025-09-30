import {StyleSheet, Platform, Dimensions} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
const {height, width} = Dimensions.get('screen');
import {RFPercentage, RFValue} from 'react-native-responsive-fontsize';
import {AppColor} from '../../constants/Colors';
import fonts from '../../constants/fonts';

const styles = StyleSheet.create({
  textInput: {
    borderBottomWidth: 1,
    borderBottomColor: AppColor.defaultBackground,
    fontSize: RFValue(16),
    color: AppColor.defaultBackground,
    fontFamily: fonts.medium,
    paddingBottom: 8,
    // marginLeft:Platform.OS==='ios'? -1:-5
  },
  textInput2: {
    fontSize: RFValue(16),
    color: AppColor.defaultBackground,
    fontFamily: fonts.medium,
    paddingBottom: 8,
    // marginLeft:Platform.OS==='ios'? -1:-5
  },
  dateInput: {
    fontSize: RFValue(16),
    color: AppColor.defaultBackground,
    fontFamily: fonts.medium,
    paddingBottom: 0,
    // marginLeft:Platform.OS==='ios'? -1:-5
  },

  sleshLine: {
    color: AppColor.defaultBackground,
    alignSelf: 'center',
    fontSize: 16,
    marginHorizontal: 3,
  },
  inputText: {
    marginBottom: Platform.OS === 'ios' ? 0 : -5,
    fontSize: RFValue(12),
    fontFamily: fonts.medium,
  },
  editInputText: {
    marginBottom: Platform.OS === 'ios' ? 2 : -5,
    fontSize: RFValue(12),
    fontFamily: fonts.medium,
    marginHorizontal: '1%',
  },
  editInputOuter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: '3%',
  },
  verifiedText: {
    fontSize: RFValue(14),
    color: 'green',
    fontFamily: fonts.medium,
    marginTop: -5,
  },
  arrowStyle: {
    marginLeft: 20,
    height: 20,
    width: 10,
    marginTop: -5,
  },
  toppMargin: {
    marginTop: height * 0.019,
  },
  countryPickerInputContainer: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    height: responsiveHeight(7),
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#D0D0D0',
    paddingHorizontal: responsiveWidth(3),
    marginTop: responsiveHeight(1.5),
  },
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: responsiveHeight(7),
  },
  countryCodeText: {
    color: AppColor.textColor,
    fontSize: responsiveFontSize(1.75),
    fontFamily: fonts.regular,
  },
  phoneInputText: {
    color: AppColor.textColor,
    fontSize: responsiveFontSize(1.75),
    fontFamily: fonts.regular,
    width: responsiveWidth(50),
    marginLeft: responsiveWidth(2),
    textAlignVertical: 'center',
    height: responsiveHeight(7),
  },
  passwordInputText: {
    color: AppColor.textColor,
    fontSize: responsiveFontSize(1.75),
    fontFamily: fonts.regular,
    width: responsiveWidth(70),
    marginLeft: responsiveWidth(2),
    textAlignVertical: 'center',
  },
});
export default styles;
