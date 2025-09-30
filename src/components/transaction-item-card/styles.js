import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppColor} from '../../constants/Colors';
import fonts from '../../constants/fonts';
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    // borderWidth: 1,
    // borderColor: "#EEEEEE",
    alignSelf: 'center',
    marginTop: 5,
    paddingHorizontal: responsiveWidth(3),
    borderRadius: 10,
    width: responsiveWidth(90),
    justifyContent: 'space-between',
    paddingVertical: responsiveHeight(1.5),
    flexDirection: 'row',
    backgroundColor: AppColor.white,
    shadowColor: '#000',
    shadowOffset: {
      height: 0,
      width: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 5,
    alignItems: 'center',
  },
  avatarCustomerContainer: {
    flexDirection: 'row',
    width: '60%',
    alignItems: 'center',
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
  subtitleText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    marginTop: 1.5,
    color: '#7D7D7D',
  },
  dateText: {
    color: '#717171',
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
  },
  actionText: {
    fontFamily: fonts.medium,
    fontSize: RFValue(14),
    color: '#1E2432',
  },
  avatarContainer: {
    alignSelf: 'center',
    backgroundColor: '#E5E5E5',
    marginTop: 5,
    marginBottom: 5,
  },
  blueText: {
    color: AppColor.defaultBackground,
    fontSize: RFValue(18),
    fontFamily: fonts.bold,
  },

  gretTextLineCut: {
    color: AppColor.buttonDisableColor,
    fontSize: RFValue(22),
    fontFamily: fonts.bold,
    textDecorationLine: 'line-through',
  },
});
export default styles;
