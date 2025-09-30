// Libraries
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize } from 'react-native-responsive-dimensions'
// Constants
import styles from './styles';
// Helpers
// Components
import HeaderTitle from '../../../components/header-title';

const SettingScreen = ({ navigation }) => {
    return (
        <SafeAreaView>
            <ScrollView contentContainerStyle={styles.scrollViewContainer} >
                <View style={styles.container}>
                    <View style={styles.headerContainer} >
                        <HeaderTitle
                            onPress={() => navigation.goBack()}
                            title="Settings"
                        />
                    </View>
                    <View style={styles.optionsContainer} >
                        <Text style={styles.header}>
                            Bookings
                        </Text>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Referal Code
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                View Bookings
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.optionsContainer} >
                        <Text style={styles.header}>
                            Accounts
                        </Text>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Help
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Notification Settings
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.optionsContainer} >
                        <Text style={styles.header}>
                            Payments
                        </Text>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Wallet
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.optionsContainer} >
                        <Text style={styles.header}>
                            Security
                        </Text>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Change Email
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Change Password
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Sign Out
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} >
                            <Text style={styles.optionText} >
                                Delete Account
                            </Text>
                            <AntDesign name="right" size={responsiveFontSize(2.5)} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
export default SettingScreen;