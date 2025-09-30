import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal'
import ScrollPicker from 'react-native-wheel-scrollview-picker';
import styles from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import fonts from '../../constants/fonts';
import axios from 'axios';
import { BASEURL, ENDPOINTS } from '../../config/Config';
import { axiosHandleError } from '../../utils/helperFunctions';
import { useNavigation } from '@react-navigation/native';
import { RFValue } from 'react-native-responsive-fontsize';
const VehicleAccessSelector = ({ onCancelPress, onSelectPress, isVisible }) => {
    const userData = useSelector(state => state.userReducer)
    const vehicles = useSelector(state => state.vechileReducer)
    const navigation = useNavigation()
    const [array, setArray] = useState(["Carpark", "Driveway", "Garage", "Public Road", "On road near other vehicles", "Other"])
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [selectedItem, setSelectedItem] = useState("Driveway")

    const renderItem = (data, index) => {
        if (index == selectedIndex) {
            return (
                <View style={styles.scrollPickerItemCotnainer} >
                    <Text style={styles.scrollPickerItemText} numberOfLines={1} >
                        {data}
                    </Text>
                </View>
            )
        } else {
            return (
                <View style={styles.scrollPickerItemCotnainer} >
                    <Text style={styles.scrollPickerItemTextUnselected} numberOfLines={1} >
                        {data}
                    </Text>
                </View>
            )
        }
    }
    const onValueChange = (data, selectedIndex) => {
        setSelectedIndex(selectedIndex)
        setSelectedItem(data)
    }
    useEffect(() => {

    }, [])
    return (
        <Modal isVisible={isVisible} backdropOpacity={0.3} style={styles.modal}>
            <View style={styles.container}>
                <Text style={{ ...styles.mainHeaderText, fontSize: RFValue(15), }}>
                    Please select where the vehicle will be parked upon pick up
                </Text>
                <View style={styles.row}>
                    <ScrollPicker
                        dataSource={array}
                        selectedIndex={selectedIndex}
                        renderItem={renderItem}
                        onValueChange={onValueChange}
                        wrapperHeight={responsiveHeight(30)}
                        wrapperWidth={responsiveWidth(50)}
                        wrapperColor={"#fff"}
                        flexDirection={"column"}
                        wrapperBackground='#ffff'
                        itemHeight={responsiveHeight(5)}
                        activeItemTextStyle={{ fontFamily: fonts.bold }}
                        itemTextStyle={{ backgroundColor: "red" }}
                        highlightColor='#d8d8d8'
                        highlightBorderWidth={2}
                    />
                </View>
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity onPress={onCancelPress} style={styles.buttonLeft}>
                        <Text style={styles.cancelButtonText}>
                            Cancel
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => onSelectPress(selectedItem)}
                        style={styles.buttonRight}>
                        <Text style={styles.nextButtonText}>
                            Select
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}
export default VehicleAccessSelector
