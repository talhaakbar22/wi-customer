import {StyleSheet, Dimensions} from 'react-native';
import {AppColor} from '../../constants/Colors';
const {height, width} = Dimensions.get('screen');
import {RFValue} from 'react-native-responsive-fontsize';
import {STATUS_BAR_HEIGHT_ANDROID} from '../../utils/dimens';
import fonts from '../../constants/fonts';
import {responsiveWidth} from 'react-native-responsive-dimensions';
const styles = StyleSheet.create({
  loader: {
    position: 'absolute',
    alignSelf: 'center',
    marginTop: height * 0.5,
  },
  container: {
    marginTop: '1%',
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    paddingTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
  },
  centeredView: {
    height: '100%',
    width: '100%',
    // marginTop: 8,
    flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
    // paddingHorizontal: "8%",
    paddingTop: 25,
    backgroundColor: 'white',
    // borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalView: {
    // margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    // padding: 35,
    // alignItems: "center",
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  openButton: {
    // backgroundColor: "#F194FF",
    // borderRadius: 20,
    // padding: 10,
    // elevation: 2
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },

  ///
  container2: {
    flex: 1,
    paddingTop: 25,
    backgroundColor: 'white',
  },
  mainView: {
    flex: 1,
    // marginTop: Platform.OS === "android" ? STATUS_BAR_HEIGHT_ANDROID : 0,
  },
  innerView: {
    height: '10%',
    backgroundColor: 'white',
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
  },
  styleView: {
    position: 'absolute',
    left: 0,
    top: 0,
    // marginLeft: width * 0.01,
    // marginTop: Platform.OS === 'ios' ? '10%': '8%',
    justifyContent: 'center',
  },
  backCircle: {
    height: height * 0.1,
    width: height * 0.1,
    alignSelf: 'center',
  },
  ManageVehicles2: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: RFValue(22),
    color: AppColor.defaultBackground,
    fontFamily: fonts.semibold,
  },
  flatTouch: {
    height: height * 0.06,
    width: '100%',
    alignSelf: 'flex-start',
    justifyContent: 'center',
    margin: 5,
  },
  flatView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginRight: responsiveWidth(5),
  },
  forwardArrow: {
    height: 13,
    width: 13,
    marginRight: '2%',
  },
  screenView: {
    backgroundColor: AppColor.defaultBackground,
    height: 0.5,
  },
  screenStyle: {
    // width: '100%',
    backgroundColor: 'white',
    marginTop: '10%',
    marginHorizontal: '5%',
  },
  backCircle2: {
    height: height * 0.1,
    width: height * 0.1,
    // alignSelf: "center"
    marginLeft: -33,
  },
  carRegtext: {
    fontSize: RFValue(14),
    fontWeight: 'bold',
    marginTop: 10,
  },
  vehicleRegistration: {
    color: AppColor.defaultBackground,
    fontSize: RFValue(14),
    marginTop: '2%',
  },
  carName: {
    borderBottomColor: 'grey',
    borderBottomWidth: 0.5,
    marginHorizontal: -40,
    marginVertical: 15,
  },
  carNameText: {
    fontSize: RFValue(14),
    marginTop: '2%',
    fontWeight: 'bold',
    marginTop: 10,
  },
  namemodel: {
    color: AppColor.defaultBackground,
    fontSize: RFValue(14),
    marginTop: '2%',
  },
  btnview: {
    borderBottomColor: 'grey',
    marginHorizontal: -40,
    borderBottomWidth: 0.5,
    marginVertical: 15,
  },
});
export default styles;
