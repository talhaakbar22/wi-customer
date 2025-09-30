import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { App } from '../screens';
import { responsiveScreenHeight } from 'react-native-responsive-dimensions'
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { AppColor } from '../constants/Colors';

const Tab = createMaterialTopTabNavigator();

function ProfileEditTopTabNavigation() {
    return (
        <Tab.Navigator screenOptions={{
            tabBarStyle: {
                height: responsiveScreenHeight(5),
                justifyContent: 'center',
                marginTop: getStatusBarHeight(true) + 10
            },
            tabBarIndicatorStyle: {
                backgroundColor: AppColor.defaultBackground,
            }
        }}>
            <Tab.Screen name="EditProfile" component={App.EditProfile} options={{ title: 'General' }} />
            {/* <Tab.Screen name="EditPasword" component={App.EditPassword} options={{ title: 'Password' }} /> */}
        </Tab.Navigator>
    );
}
export default ProfileEditTopTabNavigation