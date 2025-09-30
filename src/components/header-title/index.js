import React, { Component } from 'react';
import { Text, TouchableOpacity, View, } from 'react-native';
import { Icon } from 'react-native-elements';
import MenuIconButton from '../menu-icon';
import styles from './styles';
const HeaderTitle = ({
    style,
    onPress,
    title,
    showMenuIcon,
    showMenu,
    setShowMenu,
    onMarkAllAsReadPress,
}) => {
    return (
        <View style={[styles.header, style]}>
            <TouchableOpacity style={styles.backIconContainer} onPress={onPress} >
                <Icon type="entypo" size={20} color="#000" name="chevron-thin-left" />
            </TouchableOpacity>
            <Text style={styles.manageDocument}>{title}</Text>
            {
                showMenuIcon ? (
                    <MenuIconButton showMenu={showMenu} setShowMenu={setShowMenu} onMarkAllAsReadPress={onMarkAllAsReadPress} />
                ) : (
                    <Text style={styles.manageDocument}>{'      '}</Text>
                )
            }
        </View>
    )
}
export default HeaderTitle