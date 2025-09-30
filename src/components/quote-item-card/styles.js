// import { StyleSheet, } from "react-native";
// import { RFValue } from "react-native-responsive-fontsize";
// import { AppColor } from "../../constants/Colors";
// import { width, height } from "../../constants/Dimens";
// import fonts from "../../constants/fonts";
// import { verticalScale } from 'react-native-size-matters'
// const styles = StyleSheet.create({
//     container: {
//         width: width - 20,
//         flex: 1,
//         paddingVertical: 5,
//         borderBottomColor: "rgba(0,0,0,.4)",
//         borderBottomWidth: 1,
//         alignItems: "center",
//     },
//     text: {
//         color: AppColor.greyColor,
//         fontSize: RFValue(14),
//         fontFamily: fonts.medium,
//     },
//     hightlighttext: {
//         color: AppColor.hightlightColor,
//         fontSize: RFValue(16),
//         fontFamily: fonts.bold,
//     },
//     bodyBackground: {
//         backgroundColor: "rgba(0,0,0,0)",
//         width: width - 20,
//         maxHeight: verticalScale(165)
//     },
//     bodyContainer: {
//         padding: 1,
//         paddingLeft: 2,
//         width: width - 20,
//         justifyContent: "center",

//     },
//     Button: {
//         width: width / 2 - 25,
//         borderRadius: 8,
//         borderWidth: 1,
//         shadowColor: "#000",
//         shadowOffset: {
//             width: 0,
//             height: 2,
//         },
//         shadowOpacity: 0.25,
//         shadowRadius: 3.84,
//         backgroundColor: "#fff",
//         elevation: 5,
//         borderColor: AppColor.hightlightColor,
//         height: 40,
//         justifyContent: "center",
//         alignItems: "center",
//     }
// });
// export default styles
import {StyleSheet} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppColor} from '../../constants/Colors';
import {width, height} from '../../constants/Dimens';
import fonts from '../../constants/fonts';
import {scale, verticalScale} from 'react-native-size-matters';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
const styles = StyleSheet.create({
  quoteItemContainer: {
    width: responsiveWidth(94),
    backgroundColor: AppColor.white,
    borderRadius: 15,
    padding: responsiveWidth(5),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    alignSelf: 'center',
    marginBottom: responsiveHeight(1),
  },
  customerDetailsMainContainer: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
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
  customerDetailsMainContainer2: {
    backgroundColor: '#CDE8D9',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 3,
    marginLeft: 5,
    // flexDirection: 'row'
  },
  timeText: {
    color: '#717171',
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
    // maxWidth: responsiveWidth(35),
    textAlign: 'center',
    marginLeft: 5,
  },
  timeText33: {
    color: '#717171',
    fontSize: RFValue(10),
    fontFamily: fonts.regular,
    // maxWidth: responsiveWidth(35),
    textAlign: 'center',
    marginLeft: 5,
  },
  timeText2: {
    color: '#47B275',
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
    maxWidth: responsiveWidth(40),
    textAlign: 'center',
    padding: responsiveWidth(1),
    marginLeft: 1,

    // elevation: 5,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    // alignSelf: 'center',
  },
  timeText5: {
    color: '#47B275',
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
    maxWidth: responsiveWidth(79),
    // textAlign: 'center',
    padding: responsiveWidth(1),
    marginLeft: 1,

    // elevation: 5,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    // alignSelf: 'center',
  },
  timeText3: {
    color: '#DF241D',
    fontSize: RFValue(10),
    fontFamily: fonts.regular,
    // maxWidth: responsiveWidth(60),
    textAlign: 'center',
    padding: responsiveWidth(1),
    marginLeft: 3,

    // elevation: 5,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    // alignSelf: 'center',
  },
  popupText: {
    // position:'absolute',
    color: AppColor.textColor,
    fontSize: RFValue(14),
    fontFamily: fonts.medium,
    padding: scale(10),
    letterSpacing: 0.5,
  },
  customerImage: {
    height: responsiveWidth(15),
    width: responsiveWidth(15),
    borderRadius: 100,
    resizeMode: 'cover',
    marginRight: 10,
  },
  pickupTimeHeaderContainer: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: responsiveHeight(1),
  },
  additionalText: {
    color: '#717171',
    fontSize: RFValue(12),
    fontFamily: fonts.regular,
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
  gretTextLineCut: {
    color: AppColor.buttonDisableColor,
    fontSize: RFValue(22),
    fontFamily: fonts.bold,
    textDecorationLine: 'line-through',
  },
  priceEtaContainer: {
    alignItems: 'center',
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
});
export default styles;
