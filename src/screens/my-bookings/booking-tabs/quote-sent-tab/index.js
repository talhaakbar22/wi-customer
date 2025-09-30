import React, { Component } from 'react';
import {
    View,
    Text,
    Dimensions,
    FlatList,
} from 'react-native';
import { AppColor } from '../../../../constants/Colors';
const { height } = Dimensions.get('screen');
import styles from './styles'
import ScheduleRequestItemCard from '../../../../components/schedule-request-item-card';
const QuoteSent = props => {
    return (
        <View>
        <FlatList
          data={props.data}
          keyboardShouldPersistTaps={"always"}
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
          renderItem={({item}) => (
            <ScheduleRequestItemCard item={item} onPress={(i) => props.onPress(i)} />
          )}
          keyExtractor={(item, index) => item.id}
        />
    </View>
    );
};

export default QuoteSent