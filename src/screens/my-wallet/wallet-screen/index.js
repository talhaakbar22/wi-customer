// Libraries
import React, {useEffect, useState} from 'react';
import {View, FlatList, SafeAreaView} from 'react-native';
import {connect} from 'react-redux';
import axios from 'axios';
// Constants
import {BASEURL, ENDPOINTS} from '../../../config/Config';
import styles from './styles';
import RouteNames from '../../../constants/route-names';
// Helpers
// Components
import HeaderTitle from '../../../components/header-title';
import TransactionHeader from '../../../components/transaction-header';
import TransactionItemCard from '../../../components/transaction-item-card';

const WalletScreen = ({navigation, userData}) => {
  const [allTransactions, setAllTransactions] = useState([]);
  const [user, setUser] = useState(userData.user);
  const onTransactionPress = item => {
    navigation.navigate(RouteNames.transactionDetailScreen, {
      value: item,
    });
  };
  // console.log('allTransaction', allTransactions);
  const getCustomerTransactions = () => {
    const url = BASEURL + ENDPOINTS.GET_CUSTOMER_TRANSACTIONS;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(response => {
        setAllTransactions(response.data);
        // const priceAfterDiscount = response?.data?.result?.forEach(item => {
        //   console.log(
        //     'item?.quoteId?.coupon?.discount_amount',
        //     item?.quoteId?.coupon?.discount_amount,
        //   );
        // });
        // console.log(
        //   '>::>:>:>:>:>:>:>:>:>:>:>:>:>:>:>:>:>:>:>:',
        //   priceAfterDiscount,
        // );
        // console.log(
        //   '🚀 ~ file: index.js:32 ~ getCustomerTransactions ~ response.data:',
        //   JSON.stringify(response.data?.result?.coupon),
        // );
      })
      .catch(error => {
        alert(
          'An error occured while getting your transactions\nPlease try again later',
        );
      });
  };
  const getCustomerWalletData = () => {
    axios
      .get(BASEURL + 'users/' + userData.user._id, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(response => {
        setUser(response.data);
      })
      .catch(error => {
        // alert('An error occured while getting your wallet data.\nPlease try again later.')
      });
  };
  const renderList = ({item}) => {
    return (
      <TransactionItemCard
        Item={item}
        onPress={() => onTransactionPress(item)}
      />
    );
  };
  useEffect(() => {
    getCustomerWalletData();
    getCustomerTransactions();
  }, []);
  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.header}>
        <HeaderTitle
          title="Transactions"
          onPress={() => {
            navigation.goBack();
          }}
        />
      </View>
      <TransactionHeader user={user} />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={allTransactions?.result}
        renderItem={renderList}
        contentContainerStyle={styles.flatlistContainer}
      />
    </SafeAreaView>
  );
};
const mapStateToProps = state => {
  return {
    userData: state.userReducer,
  };
};

export default connect(mapStateToProps)(WalletScreen);
