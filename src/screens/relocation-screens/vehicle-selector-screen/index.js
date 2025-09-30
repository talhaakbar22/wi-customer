// Libraries
import React, { useEffect, useRef, useState } from "react";
import { View, Text, Dimensions, Keyboard, TextInput, TouchableOpacity, Platform, } from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import { connect } from "react-redux";
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import axios from "axios";
import { responsiveHeight } from "react-native-responsive-dimensions";
// Constants
const { height, width } = Dimensions.get("screen");
import { AppColor } from "../../../constants/Colors";
import mapStyle from '../../../constants/mapsstyles'
import styles from "./styles";
import { BASEURL, ENDPOINTS } from "../../../config/Config";
import RouteNames from "../../../constants/route-names";
// Helpers
import { axiosHandleError } from "../../../utils/helperFunctions";
// Components
import TopBar from "../../../components/top-bar-header";
import RadioButton from "../../../components/radio-button-custom";
import VechilePicker from "../../../components/relocation/vehicle-selector";
import Loader from "../../../components/loader";

const RelocationVehicleSelectorScreen = ({ navigation, route, userData, vehicles, location, }) => {
    const mapViewRef = useRef()
    const [loading, setLoading] = useState(false)
    const [keyboardHeight, setKeyboardHeight] = useState(0)
    const [ownVehicle, setOwnVehicle] = useState(true)
    const [registeration, setRegisteration] = useState('')
    const [makeAndModel, setMakeAndModel] = useState('')
    const [nextButtonDisable, setNextButtonDisable] = useState(false)
    const [vehicleId, setVehicleId] = useState(vehicles.selected_vechile.vehicleId)
    const onAnotherVehicleNextButtonPress = async () => {
        Keyboard.dismiss()
        setLoading(true)
        const url = BASEURL + ENDPOINTS.ADD_VECHILE
        axios.post(url, {
            vehicleMake: makeAndModel,
            vehicleRegistration: registeration
        }, {
            headers: {
                Authorization: `Bearer ${userData.token}`,
            }
        }).then(response => {
            setLoading(false)
            navigation.navigate(RouteNames.relocationQuestionaireSelectorScreen, {
                vehicleId: response.data.vehicle._id,
            })
        }).catch(error => {
            setLoading(false)
            axiosHandleError(error, 'An error occured while adding vehicle\nPlease try again later')
        })
    }
    const animateToRegion = () => {
        mapViewRef.current.animateToRegion({
            latitude: location.location.latitude,
            longitude: location.location.longitude,
            longitudeDelta: 0.01,
            latitudeDelta: 0.01,
        }, 1000)
    }
    const onOwnVehiclePress = () => {
        setOwnVehicle(!ownVehicle)
    }
    const onChangeVehiclePress = (vehicle) => {
        setVehicleId(vehicle.vehicleId)
    }
    const onOwnVehicleSelectedConfirmPress = () => {
        setMakeAndModel('')
        setRegisteration('')
        navigation.navigate(RouteNames.relocationQuestionaireSelectorScreen, {
            vehicleId: vehicleId,
        })
    }
    const disableCheckOtherVehicleNextButton = () => {
        if (makeAndModel == '' || registeration == '') {
            setNextButtonDisable(true)
        } else setNextButtonDisable(false)
    }
    useEffect(() => {
        Keyboard.addListener('keyboardWillShow', (data) => {
            setKeyboardHeight(data.endCoordinates.height)
        })
        Keyboard.addListener('keyboardWillHide', () => {
            setKeyboardHeight(0)
        })
        // return () => {
        //     Keyboard.removeAllListeners()
        // }
    }, [])
    useEffect(disableCheckOtherVehicleNextButton, [makeAndModel, registeration, ownVehicle])
    return (
        <View style={styles.container}>
            <Loader isLoading={loading} top={responsiveHeight(40)} />
            <MapView
                trackViewChanges={false}
                provider={PROVIDER_GOOGLE}
                followsUserLocation={true}
                initialRegion={{
                    latitude: location.location.latitude,
                    longitude: location.location.longitude,
                    longitudeDelta: 0.1,
                    latitudeDelta: 0.1,
                }}
                showsUserLocation={true}
                showsMyLocationButton={false}
                zoomEnabled={true}
                loadingEnabled={true}
                loadingIndicatorColor={AppColor.defaultBackground}
                customMapStyle={mapStyle}
                style={{
                    height: Platform.OS == 'android' ? hp(75) : hp(72.75),
                    width: width,
                }}
                ref={mapViewRef}
            />
            <View style={styles.mainView}>
                <TopBar
                    buttonPress={() => { navigation.goBack() }}
                    buttonIcon={'back'}
                    showVehicles={false}
                    nav={navigation}
                    onMyLocationPress={animateToRegion}
                />
            </View>
            <View style={[styles.bottomSheetContainer, { bottom: keyboardHeight, height: ownVehicle ? responsiveHeight(30) : height < 700 ? responsiveHeight(50) : responsiveHeight(46) }]} >
                <Text style={styles.hightlighttext}>
                    What vehicle would you like to relocate?
                </Text>
                <View style={styles.optionsContainer} >
                    <TouchableOpacity style={styles.radioButtonContainer} onPress={onOwnVehiclePress}  >
                        <RadioButton selected={ownVehicle} onPress={onOwnVehiclePress} />
                        <Text style={styles.radioButtonTitle}>Own Vehicle</Text>
                        <VechilePicker onChange={onChangeVehiclePress} />
                    </TouchableOpacity>
                </View>
                <View style={[styles.optionsContainer, { marginTop: 0 }]} >
                    <TouchableOpacity onPress={onOwnVehiclePress} style={styles.radioButtonContainer}  >
                        <RadioButton selected={!ownVehicle} onPress={onOwnVehiclePress} />
                        <Text style={styles.radioButtonTitle}>
                            Another Vehicle
                        </Text>
                    </TouchableOpacity>
                </View>
                {
                    ownVehicle == false && (
                        <View style={styles.vehicleGetDataContainer}>
                            <Text style={styles.text}>Car registration number</Text>
                            <TextInput
                                value={registeration}
                                autoCorrect={false}
                                onChangeText={setRegisteration}
                                style={styles.textInputContainer}
                                autoCapitalize="characters"
                                returnKeyType="done"
                            />

                            <Text style={[styles.text, { marginTop: 10 }]}>
                                Car make and model
                            </Text>
                            <TextInput
                                value={makeAndModel}
                                autoCorrect={false}
                                onChangeText={setMakeAndModel}
                                style={styles.textInputContainer}
                                autoCapitalize="characters"
                                returnKeyType="done"
                            />
                        </View>
                    )}

                <View style={styles.buttonsContainer}  >
                    {
                        ownVehicle ?
                            (
                                <TouchableOpacity onPress={onOwnVehicleSelectedConfirmPress} style={styles.nextButton}  >
                                    <Text style={styles.buttonText}>
                                        Confirm
                                    </Text>
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity disabled={nextButtonDisable} onPress={onAnotherVehicleNextButtonPress} style={[styles.nextButton, { backgroundColor: nextButtonDisable ? AppColor.buttonDisableColor : AppColor.defaultBackground }]} >
                                    <Text style={styles.buttonText}>
                                        Confirm
                                    </Text>
                                </TouchableOpacity>
                            )}
                </View>
            </View>
        </View>
    );
};
const mapStateToProps = state => {
    return {
        userData: state.userReducer,
        vehicles: state.vechileReducer,
        location: state.locationReducer
    }
};
const actions = {}
export default connect(mapStateToProps, actions)(RelocationVehicleSelectorScreen)
