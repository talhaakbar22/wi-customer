// Libraries
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Platform, SafeAreaView } from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import axios from 'axios';
import { connect } from 'react-redux';
// Constants
import { BASEURL, ENDPOINTS } from '../../config/Config';
import styles from './styles';
// Helpers
import { axiosHandleError } from '../../utils/helperFunctions';
// Components
import HeaderTitle from '../../components/header-title';
import Loader from '../../components/loader';
import NotificationListItem from '../../components/notification-list-item';

const NotificationScreen = ({ navigation, userData }) => {
    const [allNotifications, setAllNotifications] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [showMenu, setShowMenu] = useState(false)
    const getAllNotifications = async () => {
        try {
            setIsLoading(true)
            const { data } = await axios.get(BASEURL + ENDPOINTS.GET_USER_NOTIFICATIONS + '?limit=50', { headers: { Authorization: `Bearer ${userData.token}` } })
            setAllNotifications(data)
            setIsLoading(false)
        } catch (error) {
            setIsLoading(false)
            axiosHandleError(error, 'An error occured while getting notifications\nPlease try again later')
        }
    }
    const renderItem = ({ item, index }) => {
        if (item == null) return null
        else return (
            <NotificationListItem item={item} setIsLoading={setIsLoading} token={userData.token} />
        )
    }
    const onMenuIconPress = () => {
        setShowMenu(!showMenu)
    }
    const onMarkAllAsReadPress = async () => {
        try {
            setIsLoading(true)
            const { data } = await axios.get(BASEURL + ENDPOINTS.READ_ALL_NOTIFICATION, { headers: { Authorization: `Bearer ${userData.token}` } })
            setShowMenu(false)
            // setAllNotifications(data)
            // setIsLoading(false)
            getAllNotifications()
        } catch (error) {
            setIsLoading(false)
            axiosHandleError(error, 'An error occured while processing your requesting\nPlease try again later')
        }
    }
    useEffect(() => {
        navigation.addListener('focus', getAllNotifications)
    }, [])
    return (
        <SafeAreaView style={styles.container}>
            <Loader isLoading={isLoading} top={responsiveHeight(40)} />
            <View style={[styles.headerContainer, { zIndex: 100 }]} >
                <HeaderTitle
                    title="Notifications"
                    onPress={() => navigation.goBack()}
                    showMenuIcon={true}
                    showMenu={showMenu}
                    setShowMenu={setShowMenu}
                    onMenuIconPress={onMenuIconPress}
                    onMarkAllAsReadPress={onMarkAllAsReadPress}
                />
            </View>
            <FlatList
                data={allNotifications}
                contentContainerStyle={styles.flatListContainer}
                ListEmptyComponent={() => <Text style={{ alignSelf: 'center' }} >No Notification Found</Text>}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => item?._id}
                renderItem={renderItem}
            />
        </SafeAreaView>
    );
}
const mapStateToProps = state => {
    return {
        userData: state.userReducer,
    }
}
export default connect(mapStateToProps)(NotificationScreen)