// Libraries
import React, { useEffect, useState } from 'react';
import { View, Text, Linking, ScrollView, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import database from "@react-native-firebase/database";
// Constants
import styles from './styles';
// Helpers
// Components
import HeaderTitle from '../../../components/header-title';
import Button from '../../../components/button-custom';
import { AppColor } from '../../../constants/Colors';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { RFValue } from 'react-native-responsive-fontsize';
import RouteNames from '../../../constants/route-names';
import Loader from "../../../components/loader";
import { Path_Firebase } from "../../../config/Config";
import { useSelector } from 'react-redux';
import moment from 'moment';

const HelpScreen = ({ navigation, route, }) => {
    const { rideDetails } = route.params
    const { user } = useSelector(state => state.userReducer)
    const [list, setList] = useState([])
    const [showList, setShowList] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    useEffect(() => {
        navigation.addListener('focus', () => {
            setIsLoading(true)
            setShowList(false)
            setTimeout(() => {
                setIsLoading(false)
            }, 6000);
            if (!showList) {
                database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/`).orderByChild('issueCreatedBy').equalTo(user?._id).once('value').then((snapshot) => {
                    const promises = []
                    const data = []
                    snapshot.forEach(child => {
                        let requestItem = { ...JSON.parse(JSON.stringify(child)), key: child.key }
                        Promise.all(promises).then(() => {
                            promises.push(new Promise(async resolve => {
                                database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + child.key + '/messages/').orderByChild('user/_id').equalTo('admin').on('value', async (snapshot) => {
                                    if (snapshot.hasChildren()) {
                                        let count = 0
                                        const promises = []
                                        snapshot.forEach(child2 => {
                                            if (child2.val().isRead == false) {
                                                count += 1
                                            }
                                        })
                                        console.log(count)
                                        requestItem = { ...requestItem, count }
                                        resolve()
                                    }
                                })

                            }))
                        })

                        Promise.all(promises).then(() => {
                            promises.push(new Promise(async resolve => {
                                setTimeout(() => {
                                    data.unshift(requestItem)
                                    resolve()
                                }, 100);

                            }))
                        })

                    })
                    Promise.all(promises).then(() => {

                        setTimeout(() => {
                            setList(data)
                            setShowList(true)
                        }, 2000);
                    })
                })
            }
            setShowList(false)
        })
        if (!showList) {
            database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/`).orderByChild('issueCreatedBy').equalTo(user?._id).once('value').then((snapshot) => {
                const promises = []
                const data = []
                snapshot.forEach(child => {
                    let requestItem = { ...JSON.parse(JSON.stringify(child)), key: child.key }
                    Promise.all(promises).then(() => {
                        promises.push(new Promise(async resolve => {
                            database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + child.key + '/messages/').orderByChild('user/_id').equalTo('admin').on('value', async (snapshot) => {
                                if (snapshot.hasChildren()) {
                                    let count = 0
                                    const promises = []
                                    snapshot.forEach(child2 => {
                                        if (child2.val().isRead == false) {
                                            count += 1
                                        }
                                    })
                                    console.log(count)
                                    requestItem = { ...requestItem, count }
                                    resolve()
                                }
                            })

                        }))
                    })

                    Promise.all(promises).then(() => {
                        promises.push(new Promise(async resolve => {
                            setTimeout(() => {
                                data.unshift(requestItem)
                                resolve()
                            }, 100);

                        }))
                    })

                })
                Promise.all(promises).then(() => {

                    setTimeout(() => {
                        setList(data)
                        setShowList(true)
                    }, 2000);
                })
            })
        }

    }, [list, showList])
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.headerContainer} >
                <HeaderTitle
                    onPress={() => navigation.goBack()}
                    title="Help"
                />
            </View>
            <Loader isLoading={isLoading} top={responsiveHeight(40)} />
            {showList ? <View style={[styles.container, { justifyContent: 'center' }]}>
                <View>
                    <Text style={styles.header}>
                        We are here to help and answer any question that you might have
                    </Text>
                    <View style={styles.buttonContainer} >
                        <Button
                            backgroundColor={AppColor.defaultBackground}
                            borderColor={AppColor.defaultBackground}
                            height={responsiveHeight(6)}
                            borderRadius={20}
                            justifyContent="center"
                            alignSelf={"center"}
                            onPress={() => Linking.openURL('mailto:hello@winchit.com')}
                            borderWidth={1}
                            marginTop={responsiveHeight(2)}
                            marginBottom={responsiveHeight(2)}
                            text="Email"
                            textColor={AppColor.white}
                            fontSize={RFValue(16)}
                            width={responsiveWidth(40)}
                            disabled={false}
                            IconName='email'
                            marginHorizontal={responsiveHeight(0.5)}
                        />
                        {
                            true && (
                                <Button
                                    backgroundColor={AppColor.defaultBackground}
                                    borderColor={AppColor.defaultBackground}
                                    height={responsiveHeight(6)}
                                    borderRadius={20}
                                    justifyContent="center"
                                    alignSelf={"center"}
                                    onPress={() => {
                                        navigation.navigate(RouteNames.chatSupportScreen, { rideDetails: rideDetails, })
                                    }}
                                    borderWidth={1}
                                    marginTop={responsiveHeight(2)}
                                    marginBottom={responsiveHeight(2)}
                                    text="Chat"
                                    textColor={AppColor.white}
                                    fontSize={RFValue(16)}
                                    width={responsiveWidth(40)}
                                    disabled={false}
                                    IconName='support-agent'
                                    marginHorizontal={responsiveHeight(0.5)}
                                />
                            )
                        }
                    </View>

                </View>
                <View style={styles.flatlistContainer} >
                    <FlatList
                        data={list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))}
                        renderItem={({ item }) => {
                            return (
                                <TouchableOpacity style={styles.itemContainer} onPress={() => { navigation.navigate(RouteNames.adminChatScreen, { adminChatId: item.key }) }} >
                                    <View style={styles.outerContainer} >
                                        <View style={styles.detailContainer}>
                                            <Text style={styles.rideIdText} >
                                                {item.details}
                                            </Text>
                                            <Text style={styles.DetailsText} >
                                                <Text style={styles.rideIdText} >Title: </Text>{item.title}
                                            </Text>
                                            <Text style={styles.DetailsText} numberOfLines={2} >
                                                <Text style={styles.rideIdText} >Problem Details: </Text> {item.problem}
                                            </Text>
                                        </View>

                                        <Text style={styles.timeText}>
                                            {moment(item.createdAt).fromNow()}
                                        </Text>
                                        {
                                            item?.count > 0 && (
                                                <View style={{ position: 'absolute', right: 0, top: 0, backgroundColor: 'red', paddingHorizontal: 5, borderRadius: 50 }} >
                                                    <Text style={{ color: 'white' }} >
                                                        {(item?.count)}
                                                    </Text>
                                                </View>
                                            )
                                        }
                                    </View>
                                </TouchableOpacity>
                            )
                        }}

                    />
                </View>
            </View> : <View style={[styles.container, { justifyContent: 'center' }]}>
                <View>
                    <Text style={styles.header}>
                        We are here to help and answer any question that you might have
                    </Text>
                    <View style={styles.buttonContainer} >
                        <Button
                            backgroundColor={AppColor.defaultBackground}
                            borderColor={AppColor.defaultBackground}
                            height={responsiveHeight(6)}
                            borderRadius={20}
                            justifyContent="center"
                            alignSelf={"center"}
                            onPress={() => Linking.openURL('mailto:hello@winchit.com')}
                            borderWidth={1}
                            marginTop={responsiveHeight(2)}
                            marginBottom={responsiveHeight(2)}
                            text="Email"
                            textColor={AppColor.white}
                            fontSize={RFValue(16)}
                            width={responsiveWidth(40)}
                            disabled={false}
                            IconName='email'
                            marginHorizontal={responsiveHeight(0.5)}
                        />
                        {
                            true && (
                                <Button
                                    backgroundColor={AppColor.defaultBackground}
                                    borderColor={AppColor.defaultBackground}
                                    height={responsiveHeight(6)}
                                    borderRadius={20}
                                    justifyContent="center"
                                    alignSelf={"center"}
                                    onPress={() => {
                                        navigation.navigate(RouteNames.chatSupportScreen, { rideDetails: rideDetails, })
                                    }}
                                    borderWidth={1}
                                    marginTop={responsiveHeight(2)}
                                    marginBottom={responsiveHeight(2)}
                                    text="Chat"
                                    textColor={AppColor.white}
                                    fontSize={RFValue(16)}
                                    width={responsiveWidth(40)}
                                    disabled={false}
                                    IconName='support-agent'
                                    marginHorizontal={responsiveHeight(0.5)}
                                />
                            )
                        }
                    </View>

                </View>

            </View>}
        </SafeAreaView>
    );
};
export default HelpScreen;