// Libraries
import * as React from 'react';
import {
  View,
  Dimensions,
  TouchableOpacity,
  Text,
  SafeAreaView,
  FlatList,
  Modal,
  Alert,
  Keyboard,
} from 'react-native';
import {connect} from 'react-redux';
import {RFValue} from 'react-native-responsive-fontsize';
import {Icon} from 'react-native-elements';
import {
  responsiveWidth,
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
// Constants
import {AppColor} from '../../constants/Colors';
const {height} = Dimensions.get('screen');
import {BASEURL, ENDPOINTS} from '../../config/Config';
import styles from './styles';
// Helpers
import {axiosHandleError, checkWhiteSpaces} from '../../utils/helperFunctions';
import {EditProfileInput, Input} from '../../components/inputs-custom';
import {GetVechiles, SelectVechiles} from '../../redux/actions/vechileActions';
// Components
import HeaderTitle from '../../components/header-title';
import Button from '../../components/button-custom';
import Loader from '../../components/loader';

class MyVehicles extends React.Component {
  constructor(props) {
    super(props);
  }
  state = {
    userId: '',
    loading: false,
    Vehicles: [],
    errorotherType: false,
    errorregistrationNumber: false,
    errormake_model: false,
    errorvechle_type: false,
    modalVisible: false,
    registration_no: '',
    make_model: '',
    vehicleId: '',
    buttonDisable: false,
  };

  checkError = () => {
    const {
      numberOfPassengers,
      vechle_type,
      registrationNumber,
      make_model,
      otherType,
    } = this.state;
    if (registrationNumber === '') {
      this.setState({
        errorregistrationNumber: true,
      });
    }
    if (make_model === '') {
      this.setState({
        errormake_model: true,
      });
    }
    this.onNext();
  };
  setModalVisible = visible => {
    this.setState({modalVisible: visible});
  };

  emptyListRender = () => {
    return (
      this.state.loading === false && (
        <View style={{alignItems: 'center', width: '100%'}}>
          <Text>No Vehicles found.</Text>
        </View>
      )
    );
  };

  getVehicles = async () => {
    var myHeaders = new Headers();
    myHeaders.append('Authorization', `Bearer ${this.props.token}`);
    var requestOptions = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };

    this.setState({
      loading: true,
    });
    fetch(`${BASEURL}${ENDPOINTS.GET_VEHICLES}`, requestOptions)
      .then(response => response.json())
      .then(result => {
        if (result.vehicle) {
          let temp = [];
          result.vehicle.forEach(element => {
            let item = {};
            item['vehicleId'] = element._id;
            item['make_model'] = element.make;
            item['registration_no'] = element.registration;
            temp.push(item);
          });
          this.props.GetVechiles(temp);

          this.props.SelectVechiles(temp[0]);
          this.setState({Vehicles: temp}, function mycall() {
            this.setState({loading: false});
          });
        } else {
          this.setState({
            loading: false,
          });
          alert(
            'An error occured while getting your vehicles\nPlease try again later',
          );
        }
      })
      .catch(error => {
        axiosHandleError(
          error,
          'An error occured while getting your vehicles\nPlease try again later',
        );
      });
  };

  updateVehicle = async () => {
    Keyboard.dismiss();
    this.setState({
      loading: true,
    });
    if (this.state.vehicleId) {
      fetch(`${BASEURL}${ENDPOINTS.UPDATE_VECHILE}/${this.state.vehicleId}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${this.props.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vehicleRegistration: this.state.registration_no,
          vehicleMake: this.state.make_model,
        }),
      })
        .then(response => response.text())
        .then(data => {
          this.setState({
            loading: false,
            modalVisible: false,
          });
          this.getVehicles();
        })
        .catch(err => {
          axiosHandleError(err, 'An error occured while updating vehicle');
          this.setState({
            loading: false,
          });
        });
    } else {
      // const newVehicle = database().ref("/vehicles").push();
      let data = {
        vehicleMake: this.state.make_model,
        vehicleRegistration: this.state.registration_no,
      };
      this.addvechiletbDb(data);
    }
  };

  addvechiletbDb = data => {
    Keyboard.dismiss();
    fetch(BASEURL + ENDPOINTS.ADD_VECHILE, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.props.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
      .then(response => response.json())
      .then(data => {
        this.setState({
          loading: false,
          modalVisible: false,
        });
        this.getVehicles();
      })
      .catch(err => {
        this.setState({
          loading: false,
        });
      });
  };

  deleteVehicles = async () => {
    Alert.alert(
      'Delete Vehicle?',
      `Are you sure you want to delete ${this.state.registration_no}?`,
      [
        {
          text: 'Yes',
          onPress: () => {
            this.setState({
              loading: true,
            });
            fetch(
              `${BASEURL}${ENDPOINTS.DELETE_VECHILE}/${this.state.vehicleId}`,
              {
                method: 'DELETE',
                headers: {
                  Authorization: `Bearer ${this.props.token}`,
                  'Content-Type': 'application/json',
                },
              },
            )
              .then(response => response.text())
              .then(data => {
                this.setState({
                  loading: false,
                  modalVisible: false,
                });
                this.getVehicles();
              })
              .catch(err => {
                this.setState({
                  loading: false,
                });
              });
          },
        },
        {
          text: 'No',
        },
      ],
    );
  };
  componentDidMount() {
    const {navigation} = this.props;
    this.focusListener = navigation.addListener('focus', () => {
      // this.setState({modalVisible:this.props.route.params.isAdd?true:false})

      this.setState({
        modalVisible: false,
        Vehicles: this.props.vechiles,
        loading: false,
      });
    });
  }
  render() {
    const {Vehicles} = this.state;
    return (
      <SafeAreaView style={styles.container2}>
        <HeaderTitle
          onPress={() => this.props.navigation.goBack()}
          title={'My Vehicles'}
        />
        <View style={styles.mainView}>
          {this.state.loading ? (
            <Loader isLoading={this.state.loading} top={responsiveHeight(40)} />
          ) : (
            <FlatList
              data={Vehicles}
              keyboardShouldPersistTaps={'always'}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item}) => {
                return (
                  <>
                    <TouchableOpacity
                      style={styles.flatTouch}
                      onPress={() => {
                        this.setModalVisible(true);
                        this.setState({
                          registration_no: item.registration_no,
                          make_model: item.make_model,
                          vehicleId: item.vehicleId,
                        });
                      }}>
                      <View style={styles.flatView}>
                        <Text
                          style={{
                            fontSize: RFValue(14),
                            color: AppColor.greyColor,
                          }}
                          numberOfLines={1}>
                          {item.make_model}
                        </Text>
                        <Icon
                          type="font-awesome-5"
                          name="chevron-right"
                          size={responsiveFontSize(2.5)}
                          color={AppColor.defaultBackground}
                        />
                        {/* <Image
                            source={AppImages.forwardArrow}
                            style={styles.forwardArrow}
                          /> */}
                      </View>
                    </TouchableOpacity>
                    <View style={styles.screenView} />
                  </>
                );
              }}
              activeOpacity={1}
              style={styles.screenStyle}
              ListEmptyComponent={this.emptyListRender()}
            />
          )}
          <Modal
            transparent={true}
            visible={this.state.modalVisible}
            onRequestClose={() => {
              this.setModalVisible(false);
            }}>
            <View style={[styles.centeredView, {marginTop: -3}]}>
              <HeaderTitle
                title="My Vehicle"
                onPress={() => this.setModalVisible(false)}
              />

              <View style={{marginHorizontal: '8%'}}>
                <EditProfileInput
                  label="Car Registration Number:"
                  arrow={false}
                  showArrow={false}
                  value={this.state.registration_no}
                  // isVerified={true}
                  inputStyle={{
                    width: responsiveWidth(70),
                    marginLeft: -5,
                  }}
                  autoCapitalize="characters"
                  onChangeText={text => {
                    if (text == '') {
                      this.setState({
                        buttonDisable: true,
                      });
                    }
                    this.setState({
                      registration_no: text,
                      buttonDisable: false,
                    });
                  }}
                  setHeight={() => {
                    this.setState({
                      scrollHieght: height * 0.6,
                    });
                  }}
                />

                <EditProfileInput
                  label="Car Name and Model:"
                  arrow={false}
                  showArrow={false}
                  value={this.state.make_model}
                  // isVerified={true}
                  autoCapitalize="characters"
                  onChangeText={text => {
                    if (text == '') {
                      this.setState({
                        buttonDisable: true,
                      });
                    }
                    this.setState({
                      make_model: text,
                      buttonDisable: false,
                    });
                  }}
                  // secure={true}
                  inputStyle={{
                    width: responsiveWidth(70),
                    marginLeft: -5,
                  }}
                  setHeight={() => {
                    this.setState({
                      scrollHieght: height * 0.6,
                    });
                  }}
                />

                <View
                  style={{
                    alignItems: 'center',
                  }}>
                  <Button
                    backgroundColor={
                      this.state.buttonDisable == true
                        ? AppColor.buttonDisableColor
                        : AppColor.defaultBackground
                    }
                    height={responsiveHeight(6)}
                    borderRadius={20}
                    justifyContent="center"
                    marginTop={height * 0.03}
                    // marginBottom={10}
                    onPress={() => {
                      if (
                        this.state.registration_no == '' ||
                        checkWhiteSpaces(this.state.registration_no)
                      ) {
                        alert(
                          'Please enter registeration number of your vehicle',
                        );
                      } else if (
                        this.state.make_model == '' ||
                        checkWhiteSpaces(this.state.make_model)
                      ) {
                        alert('Please enter make and model of your vehicle');
                      } else this.updateVehicle();
                    }}
                    borderColor={
                      this.state.buttonDisable
                        ? 'white'
                        : AppColor.defaultBackground
                    }
                    disabled={this.state.buttonDisable}
                    borderWidth={1}
                    text={
                      this.state.vehicleId ? 'Update Vehicle' : 'Add Vehicle'
                    }
                    textColor="white"
                    fontSize={RFValue(12)}
                    alignSelf={'center'}
                    width={'75%'}
                  />
                  {this.state.vehicleId !== '' &&
                    this.state.Vehicles.length > 1 && (
                      <Button
                        backgroundColor={
                          this.state.buttonDisable
                            ? '#C6C6C6'
                            : AppColor.defaultBackground
                        }
                        height={height * 0.06}
                        borderRadius={20}
                        justifyContent="center"
                        marginTop={height * 0.03}
                        onPress={() => {
                          this.deleteVehicles();
                        }}
                        borderColor={
                          this.state.buttonDisable
                            ? 'white'
                            : AppColor.defaultBackground
                        }
                        borderWidth={1}
                        text="Remove this Vehicle"
                        textColor="white"
                        fontSize={RFValue(12)}
                        alignSelf={'center'}
                        width={'75%'}
                      />
                    )}
                  <Loader
                    isLoading={this.state.loading}
                    top={responsiveHeight(40)}
                  />
                </View>
              </View>
            </View>
          </Modal>
          <View
            style={{
              alignItems: 'center',
            }}>
            <Button
              backgroundColor={
                this.state.buttonDisable
                  ? '#C6C6C6'
                  : AppColor.defaultBackground
              }
              height={responsiveHeight(6)}
              borderRadius={20}
              justifyContent="center"
              marginTop={height * 0.03}
              marginBottom={10}
              onPress={() => {
                this.setState({
                  modalVisible: true,
                  registration_no: '',
                  make_model: '',
                  vehicleId: '',
                });
              }}
              borderColor={
                this.state.buttonDisable ? 'white' : AppColor.defaultBackground
              }
              borderWidth={1}
              text="Add a New Vehicle"
              textColor="white"
              fontSize={RFValue(14)}
              alignSelf={'center'}
              width={'94%'}
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
const mapStateToProps = state => {
  return {
    userdata: state.userReducer,
    token: state.userReducer.token,
    vechiles: state.vechileReducer.vechiles,
  };
};
const actions = {GetVechiles, SelectVechiles};
export default connect(mapStateToProps, actions)(MyVehicles);
