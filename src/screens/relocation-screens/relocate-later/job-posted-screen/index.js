// Libraries
import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { CommonActions } from '@react-navigation/native';
// Constants
import styles from './styles';
import { AppImages } from '../../../../assets/Images';
import RouteNames from '../../../../constants/route-names';
// Helpers
// Components

const JobPostedScreen = ({ navigation, route }) => {
    const onViewOrdersPress = () => {
        navigation.dispatch(CommonActions.reset({
            index: 1,
            routes: [
                {
                    name: RouteNames.dashboard
                },
                {
                    name: RouteNames.relocateLaterRequestDetailScreen,
                    params: {
                        item: route.params.request
                    }
                }
            ]
        }))
    }
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1, }} showsVerticalScrollIndicator={false} >
                <View style={styles.container}>
                    <View />
                    <View style={styles.headerContainer}>
                        <Image
                            source={AppImages.accepted}
                            style={styles.acceptedImage}
                        />
                        <Text style={styles.headertext}>
                            Thank you!
                            {/* Thanks for posting your relocation request! */}
                            {/* Thank you for posting your relocation request! You will be notified when you receive a quote from a driver */}
                        </Text>
                        <Text style={styles.trackText} >
                            Your scheduled relocation request has been posted for drivers to quote on. Now sit back and wait for your quotes to come in.
                        </Text>
                    </View>
                    <View style={styles.headerContainer}>
                        <Text style={styles.trackText} >
                            {/* View and track your job */}
                            You can view quotes and track your request here
                        </Text>
                        <TouchableOpacity
                            onPress={onViewOrdersPress}
                            style={styles.buttonContainer}>
                            <Text style={styles.buttonText}>
                                View Job
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};


export default JobPostedScreen;
