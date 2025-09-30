import React, { useEffect, useState } from "react";
import { Text, Image, View, Dimensions, SafeAreaView, TextInput, Platform, FlatList, Keyboard, TouchableOpacity, ImageBackground, ActivityIndicator, } from "react-native";
import { AppImages } from "../../../assets/Images";
import { AppColor } from "../../../constants/Colors";
import Entypo from "react-native-vector-icons/Entypo";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { responsiveHeight } from "react-native-responsive-dimensions";
import { getStatusBarHeight } from "react-native-status-bar-height";
import styles from './styles'
import { height } from "../../../constants/Dimens";
import * as Animatable from 'react-native-animatable'
const BreakdownLocationSelector = ({
    label1,
    label2,
    currentLocation,
    currentLocationUpdate,
    focused,
    moveToCurrentLocation,
    clearinput1,
    clearinput2,
    pickupCoordinates,
    takeToLocation,
    takeToLocationUpdate,
    dropOffCoordinates,
    autoFillListShow,
    autoFillLoading,
    setLocationText,
    onNext,
    PlacesList,
    animation,
}) => {
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const [bottom, setBottom] = useState(0)
    const [bottomSheetHeight, setBottomSheetHeight] = useState(false)
    const getButtomSheetHeight = () => {
        return {
            height: Platform.OS == 'android' ? responsiveHeight(height > 850 ? 54 : 56) : responsiveHeight(58) - getStatusBarHeight(),
            zIndex: 100
        }
    }
    const onCurrentLocationTextChange = (text) => {
        setBottomSheetHeight(true)
        currentLocationUpdate(text);
    }
    const onCurrentLocationFocus = () => {
        focused("1")
        setBottomSheetHeight(true)
    }
    const onCurrentLocationIconPress = () => {
        setBottomSheetHeight(false)
        Keyboard.dismiss()
        moveToCurrentLocation();
    }
    const onClearCurrentLocationPress = () => {
        setBottomSheetHeight(false)
        clearinput1()
    }
    const onDestinationLocationTextChange = (text) => {
        setBottomSheetHeight(true)
        takeToLocationUpdate(text);
    }
    const onDestinationLocationFocus = () => {
        focused("2");
        setBottomSheetHeight(true)
    }
    const onClearDestinationLocationPress = () => {
        setBottomSheetHeight(false)
        clearinput2()
    }
    const onTextInputBlur = () => {
        setBottomSheetHeight(false)
    }
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardWillShow',
            (data) => {
                setBottom(data.endCoordinates.height);
                setBottomSheetHeight(true)
                setKeyboardVisible(true); // or some other action
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardWillHide',
            () => {
                setBottom(0)
                setBottomSheetHeight(false)
                setKeyboardVisible(false); // or some other action
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);
    return (
        <Animatable.View duration={250} animation={animation} style={[styles.background, { bottom: isKeyboardVisible ? bottom : 0, }, bottomSheetHeight && getButtomSheetHeight()]}>
            <ImageBackground style={[{
                paddingTop: "5%",
                paddingBottom: "5%",

            }, bottomSheetHeight && getButtomSheetHeight()]} imageStyle={styles.backgroundImageStyle} source={AppImages.blurBackground}            >
                <View style={styles.subContainer} >
                    <Image tintColor="#0090FF" source={AppImages.greenLocationLine} style={styles.locationStartToDropImage} resizeMode={"contain"} />
                    <View style={styles.container}>
                        <Text style={styles.pickupFromText}                        >
                            {label1 ? label1 : "Pick me up from:"}
                        </Text>
                        <View style={styles.textInputContainer}>
                            <TextInput
                                placeholder={"Enter current location"}
                                placeholderTextColor={"rgba(0,0,0,.6)"}
                                value={currentLocation}
                                style={styles.locationInputText}
                                onChangeText={onCurrentLocationTextChange}
                                onBlur={onTextInputBlur}
                                onFocus={onCurrentLocationFocus}
                            />
                            <View style={styles.currentLocationButtonsContainer} >
                                <TouchableOpacity onPress={onCurrentLocationIconPress} >
                                    <MaterialIcons name="my-location" color="#0090FF" size={18} style={styles.currentLocationIcon} />
                                </TouchableOpacity>
                                {currentLocation !== "" && currentLocation !== null &&
                                    <TouchableOpacity onPress={onClearCurrentLocationPress} >
                                        <Entypo name="cross" size={24} color={'rgba(0,0,0,.6)'} style={styles.crossIcon} />
                                    </TouchableOpacity>
                                }
                            </View>
                        </View>
                        <Text style={styles.takeMeToText} >
                            {label1 ? label2 : "Take me to:"}
                        </Text>
                        <View style={styles.destinationTextInputContainer} >
                            <TextInput
                                padding={10}
                                placeholder={"Enter destination address"}
                                placeholderTextColor={"rgba(0,0,0,.6)"}
                                value={takeToLocation}
                                onChangeText={onDestinationLocationTextChange}
                                onBlur={onTextInputBlur}
                                style={styles.locationInputText}
                                onFocus={onDestinationLocationFocus}
                            />
                            {takeToLocation !== undefined && takeToLocation !== null && takeToLocation !== "" &&
                                <TouchableOpacity style={styles.crossIconContainer} onPress={onClearDestinationLocationPress} >
                                    <Entypo name="cross" size={24} color={'rgba(0,0,0,.6)'} style={styles.crossIcon} />
                                </TouchableOpacity>
                            }
                        </View>
                    </View>
                </View>
                {
                    !bottomSheetHeight && (
                        <View style={styles.buttonMainContainer} >
                            <TouchableOpacity
                                disabled={pickupCoordinates !== null && dropOffCoordinates !== null ? false : true}
                                style={{
                                    ...styles.button,
                                    backgroundColor: pickupCoordinates !== null && dropOffCoordinates !== null ? AppColor.defaultBackground : AppColor.buttonDisableColor,
                                    borderColor: pickupCoordinates !== null && dropOffCoordinates !== null ? AppColor.defaultBackground : AppColor.buttonDisableColor
                                }}
                                onPress={() => pickupCoordinates !== null && dropOffCoordinates !== null ? onNext() : null}
                            >
                                <Text style={styles.buttonText} >Next</Text>
                            </TouchableOpacity>
                        </View>
                    )
                }
                {autoFillListShow && (
                    <View style={styles.listMainContainer} >
                        {autoFillLoading ? (
                            <View style={styles.loaderContainer} >
                                <ActivityIndicator color={"green"} size={"large"} />
                            </View>
                        ) : (
                            <FlatList
                                keyboardShouldPersistTaps={"always"}
                                scrollEnabled={true}
                                bounces={false}
                                style={styles.flatListContainer}
                                data={PlacesList}
                                keyExtractor={(item, index) => index}
                                ItemSeparatorComponent={() => {
                                    return (
                                        <View style={styles.flatListDivider} />
                                    );
                                }}
                                renderItem={({ item }) => {
                                    return (
                                        <TouchableOpacity
                                            style={styles.flatListItemContainer}
                                            onPress={() => {
                                                Keyboard.dismiss()
                                                setBottomSheetHeight(false)
                                                setLocationText(item.description);
                                            }}
                                        >
                                            <Entypo name={"location-pin"} size={22} color={AppColor.defaultBackground} />
                                            <Text style={styles.flatListItemText} >
                                                {item.description}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                }}
                            />
                        )}
                    </View>
                )}
            </ImageBackground>
        </Animatable.View>
    );
};

export default BreakdownLocationSelector