import React, { Component, useState } from 'react';
import { View, Text, } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import styles from './styles';
import { Icon } from 'react-native-elements';
import { AppColor } from '../../constants/Colors'
const MenuIconButton = ({
    onMarkAllAsReadPress,
    showMenu,
    setShowMenu,
}) => {
    // const [showMenu, setShowMenu] = useState(false)
    return (
        <View style={[styles.container, !showMenu && { height: 40 }]}>
            <TouchableOpacity style={styles.menuIconContainer} onPress={() => setShowMenu(!showMenu)} >
                <Icon type="entypo" size={20} color="#000" name="dots-three-vertical" />
            </TouchableOpacity>
            {
                showMenu && (
                    <View style={styles.menuContainer} >
                        <TouchableOpacity style={styles.menuItemContainer} onPress={onMarkAllAsReadPress}>
                            <Icon type="material-icon" size={20} color={AppColor.defaultBackground} name="mark-email-read" style={{ width: 20, alignSelf: 'flex-start' }} />
                            <Text style={styles.menuText}>
                                Mark all as read
                            </Text>
                        </TouchableOpacity>
                    </View>
                )
            }
        </View>
    );
};



export default MenuIconButton