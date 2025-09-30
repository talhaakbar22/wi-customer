import React, { PureComponent } from 'react';
import { View, Text, Dimensions, StyleSheet, SafeAreaView, ScrollView, Image, Platform } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { Overlay } from 'react-native-elements';
import Modal from 'react-native-modal';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { AppImages } from "../../assets/Images"
const { width } = Dimensions.get('window');

function MiniOfflineSign(props) {
    const { isVisible } = props
    return (

        <Modal
            testID={'modal'}
            isVisible={isVisible}

            backdropOpacity={0.6}
            useNativeDriver={true}
            hideModalContentWhileAnimating={true}
            backdropTransitionOutTiming={0}
            animationInTiming={500}
            animationOutTiming={500}

            style={{
                justifyContent: 'center',
                position: 'absolute',
                alignSelf: 'center',
                top: 140,
            }}>
            <ScrollView
                bounces={false}
                // refreshControl={
                //   <RefreshControl
                //     refreshing={this.state.refreshing_list}
                //     onRefresh={this.onRefresh}
                //     tintColor="#000"
                //     titleColor="#000"
                //   />
                // }
                style={{
                    flex: 1,
                    marginHorizontal: (0),
                }}
                showsVerticalScrollIndicator={false}>
                <View
                    style={{
                        backgroundColor: 'white',
                        height: hp(50),
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        paddingHorizontal: 20,
                        paddingBottom: 1,
                        borderWidth: 1,
                        borderRadius: (20),
                        borderColor: '#DDDDDD',
                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginTop: 20,
                            //  marginHorizontal:20
                        }}>
                        <Text
                            style={{
                                color: 'black',
                                fontSize: 16,
                                fontWeight: 'bold',
                                // fontFamily: 'Raleway-SemiBold',
                            }}>
                            Network Error
                        </Text>
                    </View>
                    <View style={styles.errorContainer}>
                        <View>
                            <Image
                                source={AppImages.blueOldLogo}
                                style={styles.img}
                            />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.errorHead}></Text>
                            <Text style={styles.subText}>
                                Please check your network connectivity and try again
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </Modal>

    );
}

class OfflineNotice extends PureComponent {
    state = {
        isConnected: false,
    };

    componentDidMount() {

        removeNetInfoSubscription = NetInfo.addEventListener(state => {
            console.log(state, 'state');
            const offline = !(state.isConnected);
            this.setState(
                {
                    isConnected: offline,
                },
                () => {
                    console.log(this.state.isConnected, 'nnn');
                },
            );

        });


    }

    componentWillUnmount() {
        this.removeNetInfoSubscription && this.removeNetInfoSubscription();
    }

    render() {
        if (this.state.isConnected) {
            return <MiniOfflineSign isVisible={this.state.isConnected} />;
        }
        return null;
    }
}

const styles = StyleSheet.create({
    offlineContainer: {
        backgroundColor: '#b52424',
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        width,
        position: 'absolute',
        top: 0
    },
    offlineText: { color: '#fff', },
    errorContainer: {
        flex: 1,
        alignSelf: 'center',
        alignItems: 'center',
        paddingBottom: 30,
        justifyContent: 'center',
    },
    rootContainer: { justifyContent: 'flex-start', padding: 10 },
    img: { height: 120, width: 160 },
    textContainer: {
        alignItems: 'center',
    },
    title: { marginBottom: 10, fontSize: 20, fontWeight: 'bold' },
    errorHead: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 5,
    }, subText: {
        fontSize: 16,
        fontWeight: '500',
        paddingHorizontal: 50,
        textAlign: 'center',
    },

});

export default OfflineNotice;