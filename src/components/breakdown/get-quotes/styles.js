import {StyleSheet} from 'react-native';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppColor} from '../../../constants/Colors';
import fonts from '../../../constants/fonts';

const styles = StyleSheet.create({
  bottomSheetMainContainer: {
    position: 'absolute',
    width: responsiveWidth(100),
    backgroundColor: '#F8F8FF',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderTopColor: '#eeeeee',
    shadowColor: '#000000',
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.5,
    shadowRadius: 15.0,
    elevation: 1,
    bottom: 0,
    opacity: 5,
    // alignItems: "center",
    zIndex: 4,
    // paddingBottom: "5%"
  },
  headerContainer: {
    marginHorizontal: responsiveWidth(4),
  },
  headerText: {
    fontSize: RFValue(14),
    fontFamily: fonts.semibold,
    marginVertical: 10,
    color: AppColor.textColor,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  infoImg: {
    height: responsiveWidth(12),
    width: responsiveWidth(14),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  rideDetailsContainer2: {
    padding: 10,
    backgroundColor: '#CDE8D9',
    // width: responsiveWidth(100)
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    // borderRadius: 20,
    // marginVertical: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerStatusContainer: {
    justifyContent: 'flex-end',
    flexDirection: 'row',
    // overflow: 'hidden'
  },
  timerContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  timerGif: {
    width: responsiveWidth(12),
    height: responsiveWidth(12),
    resizeMode: 'contain',
  },
  flatList: {
    width: responsiveWidth(100),
    backgroundColor: '#F8F8FF',
    maxHeight: responsiveHeight(32),
  },
  couponAppliedContainer: {
    backgroundColor: AppColor.white,
    width: responsiveWidth(100),
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(5),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    margin: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginTop: responsiveHeight(1),
  },
  couponCodeText: {
    color: AppColor.defaultBackground,
    fontFamily: fonts.bold,
    fontSize: responsiveFontSize(1.75),
    textAlignVertical: 'top',
  },
  couponCodeAppliedText: {
    color: AppColor.textColor,
    fontFamily: fonts.regular,
    fontSize: responsiveFontSize(1.75),
    textAlignVertical: 'top',
  },
  removeCodeText: {
    color: AppColor.red,
    fontFamily: fonts.regular,
    fontSize: responsiveFontSize(1.65),
    textDecorationLine: 'underline',
    textAlignVertical: 'bottom',
  },
});
export default styles;
