import React, {useState} from 'react';
import Popover, {
  PopoverMode,
  PopoverPlacement,
} from 'react-native-popover-view';
import {
  Text,
  Image,
  View,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  ScrollView,
} from 'react-native';
import {AppImages} from '../../../assets/Images';
const {height, width} = Dimensions.get('screen');
import {AppColor} from '../../../constants/Colors';
import {RFValue} from 'react-native-responsive-fontsize';
import Button from '../../../components/button-custom';
import fonts from '../../../constants/fonts';
import {scale, verticalScale} from 'react-native-size-matters';
import styles from './styles';
import * as Animatable from 'react-native-animatable';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import VechileAccessPicker from '../../../components/relocation/vehicle-access-selector';
import {Icon} from 'react-native-elements';

const BreakDownQuestionaireSelector = ({
  canSterringwillTurn,
  onSteeringUpdate,
  canVehicleStart,
  onVehicleStartUpdate,
  carRoll,
  carRollUpdate,
  carAccess,
  carAccessUpdate,
  pessangersList,
  selectPessngers,
  BreakDownIssueSelectTwoButton,
  next,
  breakDownIssueButton,
  onLayout,
  animation,
}) => {
  const [visible1, setVisible1] = useState(false);
  const [visible2, setVisible2] = useState(false);
  const [visible3, setVisible3] = useState(false);
  const [visible4, setVisible4] = useState(false);
  const [visible5, setVisible5] = useState(false);

  return (
    <ScrollView>
      <Animatable.View duration={250} animation={animation} onLayout={onLayout}>
        <View
          style={{
            backgroundColor: 'white',
            marginTop: '5%',
            paddingBottom: '2%',
          }}>
          <View style={{marginHorizontal: width * 0.04}}>
            <View style={styles.textinfoView}>
              <Image
                source={AppImages.engine}
                style={{
                  height: 22,
                  width: 25,
                  resizeMode: 'contain',
                  marginRight: 5,
                }}
              />
              <Text style={[styles.listText, {marginLeft: 5}]}>
                Does your vehicle start and drive?
              </Text>
              <Popover
                animationConfig={{duration: 0}}
                isVisible={visible5}
                onRequestClose={() => setVisible5(false)}
                from={
                  <TouchableOpacity
                    onPress={() => {
                      setVisible5(true);
                    }}
                    style={{
                      paddingHorizontal: verticalScale(10),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={AppImages.info_i}
                      style={{
                        height: scale(14),
                        width: scale(14),
                        resizeMode: 'contain',
                      }}
                    />
                  </TouchableOpacity>
                }>
                <View>
                  <Text style={styles.popupText}>
                    Does the engine of your vehicle start fine?
                  </Text>
                </View>
              </Popover>
            </View>

            <View style={styles.horizontalline} />

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (canVehicleStart === 'Yes') {
                    onVehicleStartUpdate('');
                  } else {
                    onVehicleStartUpdate('Yes');
                  }
                }}>
                {canVehicleStart === 'Yes' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}
                  />
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  Yes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (canVehicleStart === 'No') {
                    onVehicleStartUpdate('');
                  } else {
                    onVehicleStartUpdate('No');
                  }
                  // this.setState({
                  //     selectedCause: ""
                  // })
                }}>
                {canVehicleStart === 'No' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  No
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (canVehicleStart === 'Not sure') {
                    onVehicleStartUpdate('');
                  } else {
                    onVehicleStartUpdate('Not sure');
                  }
                }}>
                {canVehicleStart === 'Not sure' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  Not sure
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.horizontalline} />
            <View style={styles.textinfoView}>
              <Image
                source={AppImages.steeringIcon}
                style={{
                  height: 22,
                  width: 25,
                  resizeMode: 'contain',
                  marginRight: 5,
                }}
              />
              <Text style={[styles.listText, {marginLeft: 5}]}>
                Can your steering wheel turn freely?
              </Text>
              <Popover
                animationConfig={{duration: 0}}
                isVisible={visible1}
                onRequestClose={() => setVisible1(false)}
                from={
                  <TouchableOpacity
                    onPress={() => {
                      setVisible1(true);
                    }}
                    style={{
                      paddingHorizontal: verticalScale(10),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={AppImages.info_i}
                      style={{
                        height: scale(14),
                        width: scale(14),
                        resizeMode: 'contain',
                      }}
                    />
                  </TouchableOpacity>
                }>
                <View>
                  <Text style={styles.popupText}>
                    If your steering wheel is unable to turn freely we will need
                    to connect you with a specialist recovery truck
                  </Text>
                </View>
              </Popover>
            </View>

            <View style={{...styles.horizontalline, height: 2.3}} />

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (canSterringwillTurn === 'Yes') {
                    onSteeringUpdate('');
                  } else {
                    onSteeringUpdate('Yes');
                  }
                }}>
                {canSterringwillTurn === 'Yes' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}
                  />
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  Yes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (canSterringwillTurn === 'No') {
                    onSteeringUpdate('');
                  } else {
                    onSteeringUpdate('No');
                  }
                  // this.setState({
                  //     selectedCause: ""
                  // })
                }}>
                {canSterringwillTurn === 'No' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  No
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (canSterringwillTurn === 'Not sure') {
                    onSteeringUpdate('');
                  } else {
                    onSteeringUpdate('Not sure');
                  }
                }}>
                {canSterringwillTurn === 'Not sure' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  Not sure
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.horizontalline} />

            <View style={styles.textinfoView}>
              <Image
                source={AppImages.carrollIcon}
                style={{
                  height: 25,
                  width: 25,
                  marginRight: 5,
                }}
              />
              <Text style={[styles.listText, {marginLeft: 5}]}>
                Can your car roll?
              </Text>
              <Popover
                isVisible={visible2}
                onRequestClose={() => setVisible2(false)}
                from={
                  <TouchableOpacity
                    onPress={() => {
                      setVisible2(true);
                    }}
                    style={{
                      paddingHorizontal: verticalScale(10),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={AppImages.info_i}
                      style={{
                        height: scale(14),
                        width: scale(14),
                        resizeMode: 'contain',
                      }}
                    />
                  </TouchableOpacity>
                }>
                <View>
                  <Text style={styles.popupText}>
                    If your car is unable to roll forwards and backwards we will
                    need to connect you with a specialist recovery truck
                  </Text>
                </View>
              </Popover>
            </View>

            <View style={styles.horizontalline} />

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (carRoll === 'Yes') {
                    carRollUpdate('');
                  } else {
                    carRollUpdate('Yes');
                  }
                }}>
                {carRoll === 'Yes' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  Yes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (carRoll === 'No') {
                    carRollUpdate('');
                  } else {
                    carRollUpdate('No');
                  }
                }}>
                {carRoll === 'No' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  No
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.YesNoSure}
                onPress={() => {
                  if (carRoll === 'Not sure') {
                    carRollUpdate('');
                  } else {
                    carRollUpdate('Not sure');
                  }
                }}>
                {carRoll === 'Not sure' ? (
                  <Image
                    source={AppImages.checkCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                ) : (
                  <Image
                    source={AppImages.unCheckCircle}
                    style={{
                      height: 18,
                      width: 18,
                    }}
                    resizeMode={'contain'}></Image>
                )}
                <Text
                  style={[
                    styles.listText,
                    {
                      marginLeft: 10,
                      fontFamily: fonts.semibold,
                      color: AppColor.defaultBackground,
                      fontSize: RFValue(14),
                    },
                  ]}>
                  Not sure
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.horizontalline} />

            <View style={styles.textinfoView}>
              <Text style={[styles.listText, {marginLeft: 5}]}>
                Number of passengers?
              </Text>
              <Popover
                isVisible={visible3}
                onRequestClose={() => setVisible3(false)}
                from={
                  <TouchableOpacity
                    onPress={() => {
                      setVisible3(true);
                    }}
                    style={{
                      paddingHorizontal: verticalScale(10),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={AppImages.info_i}
                      style={{
                        height: scale(14),
                        width: scale(14),
                        resizeMode: 'contain',
                      }}
                    />
                  </TouchableOpacity>
                }>
                <View>
                  <Text style={styles.popupText}>
                    How many passengers are there?
                  </Text>
                </View>
              </Popover>
            </View>

            <View style={styles.horizontalline} />

            <FlatList
              keyboardShouldPersistTaps={'always'}
              data={pessangersList}
              keyExtractor={(item, index) => index}
              horizontal={true}
              style={{
                marginTop: 10,
                zIndex: 1,
              }}
              renderItem={({item}) => {
                return (
                  <View
                    style={{
                      marginRight: 30,
                      flex: 1,
                      alignItems: 'center',
                      // height: verticalScale(30),
                      marginBottom: scale(10),
                    }}>
                    <TouchableOpacity
                      onPress={() => {
                        selectPessngers(item);
                      }}
                      style={{
                        flex: 1,
                        // height: 25,
                        backgroundColor: item.checked
                          ? AppColor.defaultBackground
                          : 'white',
                        width: 25,
                        height: 25,
                        borderRadius: 25 / 2,
                        justifyContent: 'center',
                      }}>
                      <Text
                        style={{
                          color: item.checked
                            ? 'white'
                            : AppColor.defaultBackground,
                          fontSize: RFValue(14),
                          fontFamily: fonts.regular,
                          overflow: 'hidden',
                          textAlign: 'center',

                          letterSpacing: 0.5,
                        }}>
                        {item.no}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              }}></FlatList>
            <View style={styles.horizontalline} />

            <View style={styles.textinfoView}>
              <Icon
                type="material-community"
                name="car-side"
                size={25}
                color={AppColor.defaultBackground}
              />

              <Text style={[styles.listText, {marginLeft: 5}]}>
                Vehicle access?
              </Text>
              {/* <Popover
                            isVisible={visible2}
                            onRequestClose={() => setVisible2(false)}
                            from={(
                                <TouchableOpacity
                                    onPress={() => { setVisible2(true) }}
                                    style={{
                                        paddingHorizontal: verticalScale(10),
                                        justifyContent: "center",
                                        alignItems: "center"
                                    }}
                                >
                                    <Image
                                        source={AppImages.info_i}
                                        style={{
                                            height: scale(14),
                                            width: scale(14),
                                            resizeMode: "contain"
                                        }}
                                    />
                                </TouchableOpacity>
                            )}>
                            <View>
                                <Text style={styles.popupText}>If your car is unable to roll forwards and backwards we will need to connect you with a specialist recovery truck</Text>
                            </View>
                        </Popover> */}
            </View>

            {/* <View style={{ ...styles.horizontalline, height: 2.3 }} /> */}

            {/* <View style={styles.col}> */}
            <VechileAccessPicker
              onChange={item => {
                if (item == 'Other') {
                  carAccessUpdate('');
                  setVisible4(true);
                } else {
                  setVisible4(false);
                  carAccessUpdate(item);
                }
              }}
            />

            {visible4 && (
              <View style={styles.textInputContainer}>
                <TextInput
                  placeholder={'Enter here'}
                  placeholderTextColor={'rgba(0,0,0,.6)'}
                  value={carAccess}
                  style={styles.locationInputText}
                  onChangeText={carAccessUpdate}
                  // onBlur={onTextInputBlur}
                  // onFocus={onCurrentLocationFocus}
                />
              </View>
            )}
          </View>
        </View>

        <View
          style={{
            backgroundColor: '#FFFFFF',
            marginTop: 5,
          }}>
          <Button
            disabled={!BreakDownIssueSelectTwoButton}
            backgroundColor={
              BreakDownIssueSelectTwoButton
                ? AppColor.defaultBackground
                : AppColor.buttonDisableColor
            }
            height={responsiveHeight(6)}
            borderRadius={20}
            justifyContent="center"
            marginTop={height * 0.02}
            marginBottom={height * 0.03}
            marginHorizontal={width * 0.04}
            onPress={() => {
              next('second');
            }}
            borderColor={
              breakDownIssueButton
                ? AppColor.defaultBackground
                : AppColor.buttonDisableColor
            }
            borderWidth={0}
            text="Next"
            textColor="white"
            fontSize={RFValue(14)}></Button>
        </View>
      </Animatable.View>
    </ScrollView>
  );
};

export default BreakDownQuestionaireSelector;
