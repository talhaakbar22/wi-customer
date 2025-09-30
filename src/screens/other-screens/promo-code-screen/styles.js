import {StyleSheet, Dimensions} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {AppColor} from '../../../constants/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFValue} from 'react-native-responsive-fontsize';
import fonts from '../../../constants/fonts';
const {height} = Dimensions.get('screen');
const styles = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1,
    height: responsiveHeight(100),
    width: responsiveWidth(100),
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 15,
    // justifyContent: 'flex-end'
  },
  headerContainer: {
    // position: 'absolute',
    // top: 30,
    // left: 0,
    // right: 0,
    // top: height * 0.03
    marginTop: responsiveHeight(1.5),
  },
  header: {
    color: 'black',
    fontFamily: fonts.bold,
    // fontWeight: 'bold',
    fontSize: responsiveFontSize(2.5),
    paddingTop: 15,
    alignSelf: 'center',
    textAlign: 'center',
    width: responsiveWidth(90),
  },
  buttonCancel: {
    width: Dimensions.get('window').width - 40,
    borderRadius: 5,
    alignSelf: 'center',
    borderRadius: 40,
    backgroundColor: AppColor.hightlightColor,
    height: hp(5),
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,

    elevation: 6,
  },
  buttonText: {
    color: '#fff',
    fontFamily: fonts.bold,
    fontSize: RFValue(14),
  },
  optionsContainer: {
    backgroundColor: '#F6F6F6',
    width: responsiveWidth(100),
    height: responsiveHeight(20),
    alignSelf: 'center',
    paddingVertical: responsiveWidth(1),
    marginTop: 20,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    // position: 'absolute',
    // bottom: 0
  },
  promoCodeEnterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(90),
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: responsiveHeight(2.5),
  },
  promoCodeSubContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  enterCodeText: {
    fontSize: responsiveFontSize(1.8),
    color: AppColor.textColor,
    fontFamily: fonts.softsemibold,
    marginLeft: responsiveWidth(5),
  },
  imageStyle: {
    width: responsiveWidth(30),
    height: responsiveWidth(30),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: responsiveHeight(20),
  },
  shownHereText: {
    fontSize: responsiveFontSize(2),
    color: AppColor.textColor,
    fontFamily: fonts.softsemibold,
    alignSelf: 'center',
    marginTop: responsiveHeight(1.5),
    maxWidth: responsiveWidth(35),
    textAlign: 'center',
  },
});

export default styles;
