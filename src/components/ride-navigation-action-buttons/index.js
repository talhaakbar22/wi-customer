import React from 'react'
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native'
import styles from './styles'
const ActionButtons = ({ onPress, unreadMessages, containerStyle }) => (
    <View style={styles.mainview}>
        <TouchableOpacity style={styles.button}>
            <Image
                source={require("../../assets/phone.png")}
                style={styles.buttonImage}
            />
            <Text style={styles.buttonText}>Call customer</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onPress} style={styles.button}>
            <Image
                source={require("../../assets/Message.png")}
                style={styles.buttonImage}
            />
            <Text style={styles.buttonText}>Message</Text>
            {
                unreadMessages !== 0 && unreadMessages !== '' && unreadMessages !== undefined && unreadMessages !== null && (
                    <View style={{ position: 'absolute', right: 5, top: 10, backgroundColor: 'red', paddingHorizontal: 5, borderRadius: 50 }} >
                        <Text style={{ color: 'white' }} >
                            {unreadMessages}
                        </Text>
                    </View>
                )
            }
        </TouchableOpacity>
    </View>
);

export default ActionButtons