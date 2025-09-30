import React, { Component, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
} from 'react-native';
import { AppColor } from '../../../../constants/Colors';
const { height, width } = Dimensions.get('screen');
import styles from './styles'
import ScheduleRequestItemCard from '../../../../components/schedule-request-item-card';
const Completed = props => {
  return (
    <View
      style={{
        backgroundColor: 'white',
        flex: 1,
      }}>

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
        style={styles.background}
        renderItem={({ item }) => (
          <ScheduleRequestItemCard item={item} onPress={(i) => props.onPress(i)} />
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}
export default Completed