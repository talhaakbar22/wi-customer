import React, { Component, useState } from 'react';
import {
    Image,
    TouchableOpacity,
    View,
    Text,
    FlatList,
    TouchableWithoutFeedback,
} from "react-native";
import { Icon } from 'react-native-elements';
import { connect, useDispatch, useSelector } from 'react-redux';
import { SelectVechiles } from "../../redux/actions/vechileActions";
import { AppImages } from '../../assets/Images';
import styles from './styles';
import MyLocationIcon from '../my-location-icon'
import RouteNames from '../../constants/route-names';
import { AppColor } from '../../constants/Colors';
import { responsiveWidth } from 'react-native-responsive-dimensions';
import * as Animatable from 'react-native-animatable'
import Animated, { SlideInDown, SlideInUp } from 'react-native-reanimated';
import VehicleSelector from '../vehicle-selector';
const TopBarHeader = ({
    nav,
    showList,
    listPressed,
    showVehicles,
    buttonPress,
    buttonIcon,
    onMyLocationPress,
}) => {
    const dispatch = useDispatch()
    const vehicles = useSelector(state => state.vechileReducer)
    const { notificationStatus, } = useSelector(state => state.userReducer)
    const [selectedVehicle, setSelectedVehicle] = useState(vehicles?.selected_vechile)
    const saveSelectedVehicle = (item) => {
        dispatch(SelectVechiles(item))
        // SelectVechiles(item)
        listPressed(false)
    }
    const onAddNewVehiclePress = () => {
        listPressed(false)
        nav.navigate(RouteNames.manageVehicles)
        // nav.navigate(RouteNames.manageVehicles, { userId: userId, isAdd: true })
    }
    const onListPress = () => {
        listPressed(!showList)
    }
    const flatListFooter = () => {
        return (
            <TouchableOpacity onPress={onAddNewVehiclePress} activeOpacity={1} style={styles.flatListView}>
                <Text style={styles.plusText} numberOfLines={1}>
                    +{" "}Add
                </Text>
            </TouchableOpacity>
        );
    }
    const onSelectPress = (item) => {
        dispatch(SelectVechiles(item))
        listPressed(false)
        // setSelectedVehicle(item)
    }
    return (
        <TouchableWithoutFeedback onPress={() => {
            if (showList) {
                listPressed(false)
            }
        }} >
            <View style={styles.container}>
                <TouchableOpacity style={styles.hamburgerIconContainer} onPress={buttonPress} >
                    {
                        buttonIcon == 'menu' ? <Icon type="feather" size={25} color="#000" name="menu" /> : <Icon type="entypo" size={20} color="#000" name="chevron-thin-left" />
                    }
                    {
                        buttonIcon == 'menu' && notificationStatus && (
                            <View style={styles.redDot} />
                        )
                    }
                </TouchableOpacity>
                {showVehicles && (
                    <View>
                        <View style={styles.picker}>
                            {
                                vehicles?.selected_vechile == null ? (
                                    <TouchableOpacity activeOpacity={1} style={styles.pickerOpenView} onPress={onAddNewVehiclePress}>
                                        <Text style={[styles.plusText, { marginLeft: 0, left: 0 }]} numberOfLines={1}>
                                            + Add Vehicle
                                        </Text>
                                    </TouchableOpacity>
                                ) : (
                                    <TouchableOpacity activeOpacity={1} style={[styles.pickerOpenView, { justifyContent: 'space-between', paddingHorizontal: responsiveWidth(1.5) }]} onPress={onListPress}>
                                        <Text style={styles.vehicleView} numberOfLines={1}>
                                            {vehicles.selected_vechile?.registration_no.toUpperCase()}
                                        </Text>
                                        <Icon type="entypo" size={20} color={AppColor.defaultBackground} name="chevron-down" />
                                        {/* <Image
                                            source={AppImages.arrowDown}
                                            style={styles.arrowImage}
                                            resizeMode={"contain"}
                                        /> */}
                                    </TouchableOpacity>
                                )
                            }
                        </View>
                        <View style={styles.pickerV}>
                            {/* {showList && (
                                <Animated.View style={styles.pickerOut} entering={SlideInUp} exiting={SlideInDown} >
                                    <FlatList
                                        data={vehicles.vechiles}
                                        keyExtractor={(item, index) => index.toString()}
                                        renderItem={({ item }) => {
                                            return (
                                                <TouchableOpacity style={styles.flatListView} onPress={() => { saveSelectedVehicle(item) }}>
                                                    <Text style={styles.register} numberOfLines={1}>
                                                        {item?.registration_no}
                                                    </Text>
                                                </TouchableOpacity>
                                            );
                                        }}
                                        ListFooterComponent={flatListFooter}
                                        style={styles.pickerIn}
                                    />
                                </Animated.View>
                            )
                            } */}

                            <VehicleSelector isVisible={showList} onCancelPress={() => listPressed(false)} onSelectPress={onSelectPress} />
                            {/* {
                                showVehicles && (
                                )
                            } */}
                        </View>
                    </View>
                )}
                <MyLocationIcon onPress={onMyLocationPress} />
            </View>
        </TouchableWithoutFeedback>
    )
}
export default TopBarHeader