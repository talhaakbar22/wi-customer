import React, { PureComponent, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Image, TouchableWithoutFeedback, Platform } from 'react-native';
import Modal from 'react-native-modal';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { BASEURL, ANDROID_APP_VERSION, IOS_APP_VERSION, ENDPOINTS } from "../../config/Config";
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { AppColor } from '../../constants/Colors';
import { AppImages } from '../../assets/Images';



function MiniOfflineSign(props) {
    const { isVisible } = props;
    const [countClicks, setCountClicks] = useState(0);


    const _onPressButton = () => {
        setCountClicks(countClicks + 1);
    }

    const onDownloadNewVersionPress = () => {
        const androidlink =
            'https://play.google.com/store/apps/details?id=com.codefreaks.winchitapp.customer';
        const ioslink =
            'https://apps.apple.com/gb/app/winchit/id1642303948';
        if (Platform.OS == 'android') {
            Linking.canOpenURL(androidlink).then(supported => {
                if (supported) {
                    Linking.openURL(androidlink);
                } else {
                }
            });
        } else {
            Linking.canOpenURL(ioslink).then(supported => {
                if (supported) {
                    Linking.openURL(ioslink);
                } else {
                }
            });
        }
    }


    return (

        <Modal
            testID={'version-update'}
            isVisible={isVisible}
            backdropOpacity={0.6}
            useNativeDriver={true}
            hideModalContentWhileAnimating={true}
            backdropTransitionOutTiming={0}
            animationInTiming={500}
            animationOutTiming={500}
            style={styles.connectionModalContainer}>
            <ScrollView bounces={false} style={styles.connectionModalScrollViewContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.connectionModalInsideContainer}>
                    <View style={styles.networkConnectionTextContainer}>
                        <Text style={styles.networkConnectionText}>
                            Update required
                        </Text>
                    </View>
                    <View style={styles.errorContainer}>
                        <View>
                            <TouchableWithoutFeedback onPress={_onPressButton}>
                                <Image source={AppImages.appLogoWhite} style={styles.img} />
                            </TouchableWithoutFeedback>
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={styles.subText}>
                                Please update your application to the newest version
                                available.
                            </Text>
                        </View>
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <TouchableOpacity
                                onPress={onDownloadNewVersionPress}
                                style={styles.getLatestAppVersionButtonContainer}>
                                <Text style={{ color: '#fff' }}>
                                    Update
                                </Text>
                            </TouchableOpacity>
                        </View>
                        {countClicks == 8 && <Text style={{ fontSize: 5, marginTop: 30 }}>
                            _BASE_URL:- {BASEURL}
                            ANDROID_APP_VERSION:- {ANDROID_APP_VERSION}
                            IOS_APP_VERSION:- {IOS_APP_VERSION}
                        </Text>}
                    </View>
                </View>
            </ScrollView>
        </Modal>

    );
}

class VersionUpdateNotice extends PureComponent {
    state = {
        forceUpdate: false,
    };

    componentDidMount() {

        if (Platform.OS == 'android') {
            fetch(`${BASEURL}customer/auth/verifyVersion/${ANDROID_APP_VERSION}?platform=android`, { method: 'GET', },)
                .then(data => data.json())
                .then(async res => {
                    console.log("🚀 ~ VersionUpdateNotice ~ componentDidMount ~ res:", res)
                    if (res.status === true) {
                        this.setState({
                            forceUpdate: false,
                        });
                    } else {
                        this.setState({
                            forceUpdate: true,
                        });
                    }
                }).catch(err => {
                });
        } else {
            fetch(`${BASEURL}customer/auth/verifyVersion/${IOS_APP_VERSION}?platform=ios`, { method: 'GET', }).then(data => data.json())
                .then(async res => {
                    console.log("🚀 ~ VersionUpdateNotice ~ componentDidMount ~ res:", res)
                    if (res.status === true) {
                        this.setState({
                            forceUpdate: false,
                        });
                    } else {
                        this.setState({
                            forceUpdate: true,
                        });
                    }
                }).catch(err => {
                    console.log(err, '======err', `${BASEURL}/customer/auth/verifyVersion/${IOS_APP_VERSION}?platform=ios`)
                });
        }


    }



    render() {
        if (this.state.forceUpdate) {
            return <MiniOfflineSign isVisible={this.state.forceUpdate} />;
        }
        return null;
    }
}

const styles = StyleSheet.create({
    connectionModalContainer: {
        justifyContent: 'center',
        position: 'absolute',
        alignSelf: 'center',
        top: 140,
    },
    connectionModalScrollViewContainer: {
        flex: 1,
        marginHorizontal: responsiveWidth(0),
    },
    connectionModalInsideContainer: {
        backgroundColor: 'white',
        height: hp(50),
        // borderTopLeftRadius: 20,
        // borderTopRightRadius: 20,
        // width:400,
        paddingHorizontal: 2,
        paddingBottom: 1,
        borderWidth: 1,
        borderRadius: responsiveWidth(5),
        borderColor: '#DDDDDD',
    },
    networkConnectionTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
    },
    networkConnectionText: {
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold',
    },
    errorContainer: {
        flex: 1,
        alignSelf: 'center',
        alignItems: 'center',
        paddingBottom: 30,
        justifyContent: 'center',
    },
    rootContainer: { justifyContent: 'flex-start', padding: 10 },
    img: { height: 120, width: 160, },
    textContainer: {
        alignItems: 'center',
    },
    title: { marginBottom: 10, fontSize: 20, fontWeight: 'bold' },
    getLatestAppVersionButtonContainer: {
        marginTop: 20,
        alignSelf: 'center',
        backgroundColor: AppColor.defaultBackground,
        justifyContent: 'center',
        alignItems: 'center',
        height: responsiveHeight(6),
        borderRadius: 5,
        paddingHorizontal: responsiveHeight(2),
    },
    errorHead: {
        fontSize: 18,
        fontWeight: 'bold',
    }, subText: {
        marginTop: 8,
        fontSize: 16,
        fontWeight: '500',
        paddingHorizontal: 50,
        color: '#000',
        textAlign: 'center',
    },

});

export default VersionUpdateNotice;