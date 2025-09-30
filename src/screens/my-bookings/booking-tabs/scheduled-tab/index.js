import React, { Component } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    FlatList,
} from 'react-native';
import { AppColor } from '../../../../constants/Colors';
const { height, width } = Dimensions.get('screen');
import { RFValue } from 'react-native-responsive-fontsize';
import fonts from '../../../../constants/fonts';
import ScheduleRequestItemCard from '../../../../components/schedule-request-item-card';
import styles from './styles'
const Scheduled = props => {
    return (
        <View>
            <FlatList
                data={props.data}
                ListEmptyComponent={() => (
                    <View
                        style={{
                            alignSelf: 'center',
                            marginTop: height * 0.25,
                        }}>
                        <Text
                            style={{
                                fontSize: 18,
                                color: AppColor.defaultBackground,
                            }}>
                            No Requests Found!
                        </Text>
                    </View>
                )}
                style={{
                    backgroundColor: '#F5F5F5',
                    height: '92%',
                }}
                renderItem={({ item }) => (
                    <ScheduleRequestItemCard item={item} onPress={(i) => props.onPress(i)} />
                )}
                keyExtractor={(item, index) => index.toString()}
            />
        </View>
    );
};
export default Scheduled