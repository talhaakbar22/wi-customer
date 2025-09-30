import React, { Component } from 'react'
import { Image, TouchableOpacity, StyleSheet, Dimensions, View, Text, FlatList } from 'react-native'
import { AppImages } from '../../../assets/Images'
import { connect } from 'react-redux'
import Modal from 'react-native-modal'
import { scale, verticalScale } from 'react-native-size-matters'
import styles from './styles'
import VehicleAccessSelector from '../../vehicle-access-selector'
class VechileAccessPicker extends Component {
    constructor(props) {
        super(props)
        this.state = {
            pickerOpen: false,
            Vechiles: ["Carpark", "Driveway", "Garage", "Public Road", "On road near other vehicles", "Other"],
            selectedVehicle: "Driveway",
            userId: '',
        }
    }
    async componentDidMount() {
        this.props.onChange && this.props.onChange(this.state.selectedVehicle)
    }

    render() {
        return (
            <View>
                <View
                    style={styles.picker}

                >
                    <TouchableOpacity
                        activeOpacity={1}
                        style={styles.pickerOpenView}
                        onPress={() => {
                            this.setState({
                                pickerOpen: !this.state.pickerOpen,
                            })
                        }}
                    >
                        <Text
                            style={styles.vehicleView}
                            numberOfLines={1}
                        >
                            {this.state.selectedVehicle}
                        </Text>
                        <Image
                            source={AppImages.arrowDown}
                            style={styles.arrowImage}
                            resizeMode={'contain'}
                        />
                    </TouchableOpacity>

                </View>



                {/* <Modal
                    style={styles.pickerOut}
                    animationIn={"fadeInUp"}
                    animationInTiming={300}
                    animationOut={"fadeOutDown"}
                    useNativeDriver={true}
                    backdropOpacity={0}
                    animationOutTiming={300}
                    isVisible={this.state.pickerOpen}
                    onBackdropPress={() => this.setState({ pickerOpen: false })}
                >
                    <View style={{ backgroundColor: "#fff", width: scale(200), height: verticalScale(250), alignSelf: "center", padding: 5, borderRadius: 5, }}>
                        <FlatList
                            keyboardShouldPersistTaps={"always"}
                            data={this.state.Vechiles}
                            bounces={false}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity
                                        style={styles.flatListView}
                                        onPress={() => {
                                            this.setState({
                                                selectedVehicle: item,
                                                pickerOpen: false,
                                            })
                                            this.props.onChange && this.props.onChange(item)
                                        }}
                                    >
                                        <Text
                                            style={styles.register}
                                            numberOfLines={1}
                                        >
                                            {item.registration_no}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            }}
                            style={styles.pickerIn}
                        />
                    </View>
                </Modal> */}
                <VehicleAccessSelector isVisible={this.state.pickerOpen} onCancelPress={() => this.setState({ pickerOpen: false })} onSelectPress={item => {
                    this.setState({
                        selectedVehicle: item,
                        pickerOpen: false,
                    })
                    this.props.onChange && this.props.onChange(item)
                }} />
            </View>


        )
    }
}

const mapStateToProps = state => {
    return {
        userdata: state.userReducer,
        vechiles: state.vechileReducer
    }
};
const actions = {};
export default connect(mapStateToProps, actions)(VechileAccessPicker);
