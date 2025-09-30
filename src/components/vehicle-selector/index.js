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
const VehicleSelector = ({ onCancelPress, onSelectPress, isVisible }) => {
    const userData = useSelector(state => state.userReducer)
    const vehicles = useSelector(state => state.vechileReducer)
    const navigation = useNavigation()
    const [array, setArray] = useState(vehicles.vechiles)
    const [selectedIndex, setSelectedIndex] = useState(vehicles?.selected_vechile == null ? 0 : vehicles?.vechiles?.findIndex(item => { return item?.vehicleId == vehicles?.selected_vechile?.vehicleId }))
    const [selectedItem, setSelectedItem] = useState(vehicles?.selected_vechile)
    const getVehicleData = async () => {
        try {
            const { data } = await axios.get(BASEURL + ENDPOINTS.GET_VEHICLES, { headers: { Authorization: `Bearer ${userData.token}` } })
            if (data.vehicle?.length > 0) {
                let temp = []
                data.vehicle.forEach(element => {
                    let item = {}
                    item["vehicleId"] = element._id
                    item['make_model'] = element.make
                    item['registration_no'] = element.registration
                    temp.push(item)
                })
                setSelectedItem(temp[0])
                setSelectedIndex(0)
                setArray(temp)
            }
        } catch (error) {
            axiosHandleError(error, 'An error occured while syncing your vehicles')
        }
    }
    const renderItem = (data, index) => {
        if (index == selectedIndex) {
            return (
                <View style={styles.scrollPickerItemCotnainer} >
                    <Text style={styles.scrollPickerItemText} numberOfLines={1} >
                        {data?.make_model} {data?.registration_no}
                    </Text>
                </View>
            )
        } else {
            return (
                <View style={styles.scrollPickerItemCotnainer} >
                    <Text style={styles.scrollPickerItemTextUnselected} numberOfLines={1} >
                        {data?.make_model} {data?.registration_no}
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
        navigation.addListener('focus', getVehicleData)
    }, [])
    return (
        <Modal isVisible={isVisible} backdropOpacity={0.3} style={styles.modal}>
            <View style={styles.container}>
                <Text style={styles.mainHeaderText}>
                    Select Your Vehicle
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
export default VehicleSelector
