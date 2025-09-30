import React from 'react';
import {View, StyleSheet, TouchableOpacity, Text} from 'react-native';
import {RFValue} from 'react-native-responsive-fontsize';
import {Avatar} from 'react-native-elements';
import moment from 'moment';
import styles from './styles';
import {AppColor} from '../../constants/Colors';
import getSymbolFromCurrency from 'currency-symbol-map';
const TransactionItemCard = ({Item, onPress}) => {
  const {action, createdAt, amount} = Item;
  console.log(
    '----------------------------------------------------------------',
  );
  console.log('item inside transactionItemCard', action);
  console.log(
    '----------------------------------------------------------------',
  );

  return (
    <TouchableOpacity
      style={styles.mainView}
      onPress={onPress}
      disabled={
        action === 'Tip' || action === 'Admin Commission On Cancel'
          ? true
          : false
      }>
      <View style={styles.avatarCustomerContainer}>
        <Avatar
          size={50}
          source={{uri: Item?.driverId?.avatar}}
          rounded
          activeOpacity={0.7}
          containerStyle={styles.avatarContainer}
        />
        {action === 'Booking Created' && (
          <View style={styles.titlesubtitleview}>
            <Text style={[styles.titleText, {marginRight: 5}]}>
              Paid {getSymbolFromCurrency('GBP')}
              {Item?.quoteId?.price_after_discount
                ? Item?.quoteId?.price_after_discount + 5
                : parseFloat(amount).toFixed(2)}
            </Text>

            <Text style={styles.dateText}>
              {moment(createdAt).format('llll')}
            </Text>
          </View>
        )}
        {action === 'Admin Commission On Cancel' && (
          <View style={styles.titlesubtitleview}>
            <Text style={styles.titleText}>
              Cancellation Fee £{parseFloat(amount).toFixed(2)}
            </Text>
            <Text style={styles.dateText}>
              {moment(createdAt).format('llll')}
            </Text>
          </View>
        )}
        {action === 'Tip' && (
          <View style={styles.titlesubtitleview}>
            <Text style={styles.titleText}>
              Tipped £{parseFloat(amount).toFixed(2)}
            </Text>
            <Text style={styles.dateText}>
              {moment(createdAt).format('llll')}
            </Text>
          </View>
        )}
        {action === 'Refund' && (
          <View style={styles.titlesubtitleview}>
            <Text style={styles.titleText}>
              Refunded £{parseFloat(amount).toFixed(2)}
            </Text>
            <Text style={styles.dateText}>
              {moment(createdAt).format('llll')}
            </Text>
          </View>
        )}
      </View>
      <View style={{alignItems: 'center'}}>
        <Text
          style={{
            ...styles.actionText,
            color:
              action === 'Refund'
                ? AppColor.defaultBackground
                : AppColor.textColor,
            // fontWeight: "bold",
          }}>
          {action === 'Admin Commission On Cancel'
            ? null
            : getSymbolFromCurrency('GBP')}
          {action === 'Refund'
            ? `${parseFloat(amount).toFixed(2)}`
            : action === 'Admin Commission On Cancel'
            ? null
            : `${
                Item?.quoteId?.price_after_discount
                  ? Item?.quoteId?.price_after_discount + 5
                  : parseFloat(amount).toFixed(2)
              }`}
        </Text>
        {Item?.quoteId?.price_after_discount &&
        action !== 'Admin Commission On Cancel' &&
        action !== 'Refund' ? (
          <Text style={[styles.gretTextLineCut, {fontSize: RFValue(14)}]}>
            {getSymbolFromCurrency('GBP')}
            {parseFloat(amount).toFixed(2)}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default TransactionItemCard;
