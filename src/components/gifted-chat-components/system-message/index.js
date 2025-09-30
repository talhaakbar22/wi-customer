import React, { Component, useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Icon } from 'react-native-elements';
import moment from 'moment';
import { AppColor } from '../../../constants/Colors';
import styles from './styles';
const SystemMessage = ({ currentMessage, isLoading, onRejectPress, onAcceptPress, showButtons }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.headerText}>
                New Proposed Time
            </Text>
            <Text style={styles.reasonText}>
                Reason: {currentMessage?.metaData?.reason}
            </Text>
            <View style={styles.timeDetailsMainContainer} >
                <View style={styles.timeDetailsContainer}>
                    <Icon type="material-community" size={15} color={AppColor.defaultBackground} name="calendar-month-outline" />
                    <Text style={styles.timeText}>
                        {moment(new Date(currentMessage?.metaData?.date)).format('ddd DD MMM')} {' '}
                    </Text>
                </View>
                <View style={styles.timeDetailsContainer}>
                    <Icon type="material-community" size={15} color={AppColor.defaultBackground} name="clock-time-four-outline" />
                    <Text style={styles.timeText}>
                        {moment(new Date(currentMessage?.metaData?.date)).format('hh:mm a')}
                    </Text>
                </View>
            </View>
            {
                showButtons && (
                    <View style={styles.buttonsContainer}>
                        <TouchableOpacity style={styles.buttonLeft} disabled={isLoading} onPress={() => onRejectPress(currentMessage?.metaData?.requestId, currentMessage?.metaData?.requestIdInFirebase)} >
                            <Text style={styles.leftButtonText}>
                                Reject
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity disabled={isLoading} style={styles.buttonRight} onPress={() => onAcceptPress(currentMessage?.metaData)} >
                            <Text style={styles.rightButtonText}>
                                Accept
                            </Text>
                        </TouchableOpacity>
                    </View>
                )
            }
        </View>
    );
};
export default SystemMessage;