import React, { Component, useState } from 'react';
import {
    Text,
    TouchableOpacity,
    Image,
    View,
    Dimensions,
    StyleSheet,
    Platform,
    ImageBackground,
} from 'react-native';
import { AppImages } from '../../../assets/Images';
const { height, width } = Dimensions.get('screen')
import { AppColor } from '../../../constants/Colors';
import { RFValue } from "react-native-responsive-fontsize";
import Button from '../../../components/button-custom';
import fonts from '../../../constants/fonts';
import { moderateScale } from 'react-native-size-matters';
import * as Animatable from 'react-native-animatable'
import styles from './styles';
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

const BreakdownIssueSelector = ({
    selectedCause,
    update,
    breakDownIssueButton,
    next,
    currTime,
    morning,
    afternoon,
    evening,
    name,
    selectedVehicle,
    onLayout,
    animation
}) => {
    const [show_error, setShow_error] = useState(false)
    return (
        <Animatable.View duration={250} animation={animation} style={styles.mainView} onLayout={onLayout} >
            <ImageBackground
                blurRadius={10}
                source={AppImages.blurBackground}
                style={styles.gerrtingMessage}>
                <Text style={{ ...styles.morningtext, marginBottom: 10, }}>
                    {currTime <= 12 && currTime >= 4 ? morning : currTime >= 12 && currTime <= 18 ? afternoon : evening}, {name}
                </Text>
                <View style={styles.VechileView}>
                    <Text style={styles.morningtext}>My Vehicle</Text>
                    <Image
                        source={AppImages.iconCar}
                        style={{
                            height: 15,
                            width: width * 0.1,
                            marginLeft: 5,
                            marginTop: Platform.OS === 'ios' ? 4 : 0,
                        }}
                        resizeMode={'contain'}
                    />
                </View>
                <Text style={styles.bluetext}>
                    {selectedVehicle?.make_model + ' - ' + selectedVehicle?.registration_no}
                </Text>
            </ImageBackground>

            <View style={{ marginHorizontal: width * 0.04 }}>
                <TouchableOpacity
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                    onPress={() => {
                        setShow_error(false)
                        selectedCause === "Accident" ? update("") : update("Accident")
                    }
                    }>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}
                    >
                        <Image
                            source={AppImages.carCrashIcon}
                            style={{
                                height: 30,
                                width: 28
                            }}
                            resizeMode={'contain'}
                        ></Image>
                        <Text
                            style={[styles.listText, {}]}
                        >Accident</Text>
                    </View>
                    <Image
                        source={selectedCause === "Accident" ? AppImages.checkCircle : AppImages.unCheckCircle}
                        style={{
                            height: 20,
                            width: 20
                        }}
                        resizeMode={'contain'}
                    ></Image>
                </TouchableOpacity>

                {/* //Overheating*/}
                <TouchableOpacity style={styles.row}
                    onPress={() => {
                        setShow_error(false)
                        selectedCause === "Overheating" ? update("") : update("Overheating")
                    }}
                >
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}
                    >
                        <Image
                            source={AppImages.OverheatingIcon}
                            style={{
                                height: 30,
                                width: 26
                            }}
                            resizeMode={'contain'}
                        ></Image>
                        <Text
                            style={styles.listText}
                        >Overheating</Text>
                    </View>
                    <Image
                        source={selectedCause === "Overheating" ? AppImages.checkCircle : AppImages.unCheckCircle}
                        style={{
                            height: 20,
                            width: 20
                        }}
                        resizeMode={'contain'}
                    ></Image>
                </TouchableOpacity>

                {/* //Wrong fuel */}
                <TouchableOpacity
                    style={styles.row}
                    onPress={() => {
                        setShow_error(false)
                        selectedCause === "Wrong fuel" ? update("") : update("Wrong fuel")
                    }}
                >
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',

                        }}
                    >
                        <Image
                            source={AppImages.WrongfuelIcon}
                            style={{
                                height: 25,
                                width: 25
                            }}
                            resizeMode={'contain'}
                        ></Image>
                        <Text
                            style={styles.listText}
                        >Wrong fuel</Text>
                    </View>
                    <Image
                        source={selectedCause === "Wrong fuel" ? AppImages.checkCircle : AppImages.unCheckCircle}
                        style={{
                            height: 20,
                            width: 20
                        }}
                        resizeMode={'contain'}
                    ></Image>
                </TouchableOpacity>

                {/* //Battery died */}
                <TouchableOpacity
                    style={styles.row}
                    onPress={() => {
                        setShow_error(false)
                        selectedCause === "Battery died" ? update("") : update("Battery died")
                    }}
                >
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',

                        }}
                    >
                        <Image
                            source={AppImages.batteryIcon}
                            style={{
                                height: 25,
                                width: 25
                            }}
                            resizeMode={'contain'}
                        ></Image>
                        <Text
                            style={styles.listText}
                        >Battery died</Text>
                    </View>
                    <Image
                        source={selectedCause === "Battery died" ? AppImages.checkCircle : AppImages.unCheckCircle}
                        style={{
                            height: 20,
                            width: 20
                        }}
                        resizeMode={'contain'}
                    ></Image>
                </TouchableOpacity>

                {/* //Puncture */}
                <TouchableOpacity
                    style={styles.row}
                    onPress={() => {
                        setShow_error(false)
                        selectedCause === "Puncture" ? update("") : update("Puncture")
                    }}
                >
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',

                        }}
                    >
                        <Image
                            source={AppImages.punctureIcon}
                            style={{
                                height: 25,
                                width: 25
                            }}
                            resizeMode={'contain'}
                        ></Image>
                        <Text
                            style={styles.listText}
                        >Puncture</Text>
                    </View>
                    <Image
                        source={selectedCause === "Puncture" ? AppImages.checkCircle : AppImages.unCheckCircle}
                        style={{
                            height: 20,
                            width: 20
                        }}
                        resizeMode={'contain'}
                    ></Image>
                </TouchableOpacity>


                <TouchableOpacity
                    style={styles.row}
                    onPress={() => {
                        setShow_error(false)
                        selectedCause === "Other" ? update("") : update("Other")
                    }}
                >
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',

                        }}
                    >
                        <Image
                            source={AppImages.otherHazardIcon}
                            style={{
                                height: 25,
                                width: 25
                            }}
                            resizeMode={'contain'}
                        ></Image>
                        <Text
                            style={styles.listText}
                        >Other</Text>
                    </View>
                    <Image
                        source={selectedCause === "Other" ? AppImages.checkCircle : AppImages.unCheckCircle}
                        style={{
                            height: 20,
                            width: 20
                        }}
                        resizeMode={'contain'}
                    ></Image>
                </TouchableOpacity>
                {show_error ?
                    <TouchableOpacity
                        style={styles.row}>
                        <Text style={{ color: "red", fontFamily: fonts.bold }}>Please Select Breakdown type</Text>
                    </TouchableOpacity>
                    : null}
            </View>

            <View
                style={{
                    backgroundColor: '#FFFFFF',
                    marginTop: 5,

                }}
            >
                <Button
                    backgroundColor={breakDownIssueButton ? AppColor.defaultBackground : AppColor.buttonDisableColor}
                    disable={!breakDownIssueButton}
                    height={responsiveHeight(6)}
                    borderRadius={20}
                    justifyContent='center'
                    marginTop={height * 0.03}
                    marginBottom={height * 0.03}
                    marginHorizontal={width * 0.04}
                    onPress={() => {
                        breakDownIssueButton ?
                            next('first') : setShow_error(true)
                    }}
                    borderColor={breakDownIssueButton ? AppColor.defaultBackground : AppColor.buttonDisableColor}
                    borderWidth={0}
                    text='Next'
                    textColor='white'
                    fontFamily={fonts.bold}
                    fontSize={RFValue(14)}
                ></Button>
            </View>
        </Animatable.View>
    )
}

export default BreakdownIssueSelector