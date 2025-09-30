// Libraries
import React, { useEffect, useRef, useState } from "react";
import { View, Text, Dimensions, Keyboard, TextInput, TouchableOpacity, Platform, Alert, } from "react-native";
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
import RelocateQuestionaireSelector from "../../../components/breakdown/questionaire-selector-relocate";
import Loader from "../../../components/loader";

const RelocationQuestionaireSelectorScreen = ({ navigation, route, userData, vehicles, location, }) => {
    const mapViewRef = useRef()
    const { vehicleId } = route.params
    const [loading, setLoading] = useState(false)
    const [keyboardHeight, setKeyboardHeight] = useState(0)
    const [ownVehicle, setOwnVehicle] = useState(true)
    const [animation, setAnimation] = useState('slideInRight')
    const [bottomSheetHeight, setBottomSheetHeight] = useState(responsiveHeight(20))
    const [canSteeringWheelTurn, setCanSteeringWheelTurn] = useState('')
    const [canCarRoll, setCanCarRoll] = useState('')
    const [canCarAccess, setCanCarAccess] = useState('')
    const [canVehicleStart, setCananVehicleStart] = useState('')
    const [breakdownIssueSelectTwoButton, setBreakdownIssueSelectTwoButton] = useState(false)


    const animateToRegion = () => {
        mapViewRef.current.animateToRegion({
            latitude: location.location.latitude,
            longitude: location.location.longitude,
            longitudeDelta: 0.01,
            latitudeDelta: 0.01,
        }, 1000)
    }

    const onViewLayout = (event) => {
        const { x, y, width, height } = event.nativeEvent.layout
        setBottomSheetHeight(height)
    }
    const onSubmitPress = (from) => {
        setAnimation('slideInRight')
        navigation.navigate(RouteNames.relocationLocationSelectorScreen, {
            vehicleId: vehicleId,
            canCarAccess: canCarAccess,
            canCarRoll: canCarRoll,
            canVehicleStart: canVehicleStart,
            canSteeringWheelTurn: canSteeringWheelTurn
        })
    }
    const onSteeringWheelStatusPress = (text) => {
        setCanSteeringWheelTurn(text)
    }
    const onCarRollStatusPress = (text) => {
        setCanCarRoll(text)
    }
    const onVehicleStartUpdatePress = (text) => {
        setCananVehicleStart(text)
    }
    const onCarAccessStatusPress = (text) => {
        setCanCarAccess(text)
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

    useEffect(() => {
        if (canCarRoll != '' && canSteeringWheelTurn != '' && canCarAccess != '' && canVehicleStart != '') {
            setBreakdownIssueSelectTwoButton(true)
        } else {
            setBreakdownIssueSelectTwoButton(false)
        }
    }, [canCarRoll, canCarAccess, canVehicleStart, canSteeringWheelTurn])
    return (
        <View style={styles.container}>
            <Loader isLoading={loading} top={responsiveHeight(30)} />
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
                    height: Platform.OS == 'android' ? hp(60) : hp(72.75),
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
            <View style={[styles.bottomSheetContainer, { bottom: keyboardHeight, height: ownVehicle ? responsiveHeight(70) : height < 700 ? responsiveHeight(50) : responsiveHeight(46) }]} >
                <RelocateQuestionaireSelector
                    canSterringwillTurn={canSteeringWheelTurn}
                    BreakDownIssueSelectTwoButton={breakdownIssueSelectTwoButton}
                    onSteeringUpdate={onSteeringWheelStatusPress}
                    carRoll={canCarRoll}
                    canVehicleStart={canVehicleStart}
                    onVehicleStartUpdate={onVehicleStartUpdatePress}
                    carRollUpdate={onCarRollStatusPress}
                    carAccess={canCarAccess}
                    carAccessUpdate={onCarAccessStatusPress}
                    next={onSubmitPress}
                    onLayout={onViewLayout}
                    animation={animation}
                />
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
export default connect(mapStateToProps, actions)(RelocationQuestionaireSelectorScreen)
