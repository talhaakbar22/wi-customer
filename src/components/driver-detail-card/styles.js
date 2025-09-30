import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {AppColor} from '../../constants/Colors';
import fonts from '../../constants/fonts';
import {RFValue} from 'react-native-responsive-fontsize';
const styles = StyleSheet.create({
  customerDetailsMainContainer: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: responsiveHeight(10),
  },
  customerDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  customerImageAndNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  driverNameText: {
    color: 'black',
    fontSize: responsiveFontSize(1.65),
    fontFamily: fonts.medium,
    fontWeight: '700',
  },
});
export default styles;
