// Libraries
import React, {useState, useEffect, useRef} from 'react';
import {SafeAreaView, Text, View, Platform} from 'react-native';
import {connect} from 'react-redux';
import axios from 'axios';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import BottomSheet from '@gorhom/bottom-sheet';
// Constants
import {BASEURL, ENDPOINTS, WINCHIT_FEE} from '../../../config/Config';
import {AppColor} from '../../../constants/Colors';
import styles from './styles';
import mapStyle from '../../../constants/mapsstyles';
import {height} from '../../../constants/Dimens';
// Helpers
// Components
import CustomerMapDirectoinView from '../../../components/map-view-directions';
import MarkerComponent from '../../../components/map-marker';
import TopBar from '../../../components/top-bar-header';
import {axiosHandleError} from '../../../utils/helperFunctions';

const TransactionDetailScreen = ({route, userData, navigation, location}) => {
  const {value} = route.params;
  console.log('value================================', value);
  const mapView = useRef();
  const [transactionDetail, setTransactionDetail] = useState(null);
  const [totalTransactionDetail, setTotalTransactionDetail] = useState(null);
  const [tipDetail, setTipDetail] = useState(null);
  const [feeDetail, setFeeDetail] = useState(null);
  const [couponDetail, setCouponDetail] = useState(null);
  const [total, setTotal] = useState(0);
  const [couponCode, setCouponCode] = useState(null);
  const getCouponDetails = async id => {
    try {
      const {data} = await axios.post(
        BASEURL + ENDPOINTS.GET_DISCOUNT_CODE_DETAILS_BY_ID,
        {id: id},
        {headers: {Authorization: `Bearer ${userData.token}`}},
      );
      setCouponCode(data?.coupon);
    } catch (error) {}
  };
  console.log(
    'tip details================================================================',
    tipDetail?.amount,
  );
  console.log(userData.token);
  const getTransactionDetails = () => {
    const url =
      BASEURL + ENDPOINTS.GET_TRANSACTION_DETAIL + value.bookingId._id;
    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      })
      .then(response => {
        console.log(
          'JSON.stringify(response.data.result)JSON.stringify(response.data.result)',
          JSON.stringify(response.data.result),
        );
        setTransactionDetail(response.data);
        let totalAmount = 0;
        let earnedAmount = 0;
        response.data?.result?.map(item => {
          console.log('item>>>>>>>>', item?.action);
          if (item?.action == 'Tip') {
            totalAmount += item?.amount;
            setTipDetail(item);
          }
          if (item?.action == 'Booking Created') {
            totalAmount = item?.amount;
            setTotalTransactionDetail(item);
          }
          if (
            item?.action == 'Booking Created' &&
            value?.action == 'Booking Created'
          ) {
            totalAmount = item?.amount;
            setTotalTransactionDetail(item);
          }
          if (item?.action == 'Booking Created' && value?.quoteId?.coupon) {
            totalAmount = value?.quoteId?.price_after_discount
              ? totalTransactionWithFee
              : value?.amount?.toFixed(2);
            setTotalTransactionDetail(item);
          }
          if (item?.action == 'Coupon Discount') {
            totalAmount -= item?.amount;
            setCouponDetail(item);
            getCouponDetails(item?.quoteId?.coupon);
          }
          if (item?.action == 'Fee') {
            totalAmount += item?.amount;
            setFeeDetail(item);
          }
          if (value?.action == 'Refund') {
            totalAmount = value?.amount;
            setFeeDetail(null);
          }
        });
        setTotal(totalAmount);
      })
      .catch(error => {
        alert(
          'An error occured while getting transaction details\nPlease try again later',
        );
      });
  };
  console.log('totalAmount: ' + total);
  const focusOnMarkers = () => {
    if (transactionDetail?.result[0]?.bookingId?.isKeyAtPickupLocation === 'No')
      mapView.current.fitToSuppliedMarkers(['1', '2', '3'], {
        edgePadding: {
          top: responsiveHeight(1),
          bottom: responsiveHeight(1),
          right: responsiveHeight(1),
          left: responsiveHeight(1),
        },
      });
    else
      mapView.current.fitToSuppliedMarkers(['2', '3'], {
        edgePadding: {
          top: responsiveHeight(1),
          bottom: responsiveHeight(1),
          right: responsiveHeight(1),
          left: responsiveHeight(1),
        },
      });
  };
  const onBackButtonPress = () => {
    navigation.goBack();
  };
  const animationToRegion = () => {
    mapView.current.animateToRegion(
      {
        latitude: location.location.latitude,
        longitude: location.location.longitude,
        longitudeDelta: 0.01,
        latitudeDelta: 0.01,
      },
      1000,
    );
  };
  useEffect(getTransactionDetails, []);
  const iphoneSmallScreenHeightGet = () => {
    if (Platform.OS == 'ios' && responsiveHeight(100) < 700) {
      if (tipDetail == null) {
        if (couponDetail == null) {
          return responsiveHeight(41);
        } else return responsiveHeight(47);
      } else return responsiveHeight(52);
    } else {
      if (tipDetail == null) {
        return responsiveHeight(41);
      } else return responsiveHeight(47);
      // return responsiveHeight(47)
    }
  };
  const subTotalAfterDiscount =
    `${value?.amount.toFixed(2)}` -
    `${value?.quoteId?.coupon?.discount_amount}`;
  const totalTransactionWithFee = value?.quoteId?.price_after_discount + 5;
  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.mainHeader}>
        <TopBar
          buttonPress={onBackButtonPress}
          nav={navigation}
          showList={false}
          buttonIcon="back"
          showVehicles={false}
          onMyLocationPress={animationToRegion}
        />
      </View>
      {transactionDetail !== null && (
        <MapView
          initialRegion={{
            latitude: location.location.latitude,
            longitude: location.location.longitude,
            longitudeDelta: 0.6,
            latitudeDelta: 0.6,
          }}
          provider={PROVIDER_GOOGLE}
          ref={mapView}
          style={{height: responsiveHeight(87.5)}}
          customMapStyle={mapStyle}
          followsUserLocation={false}
          // showsUserLocation={false}
          showsMyLocationButton={false}
          loadingEnabled={true}
          loadingIndicatorColor={AppColor.defaultBackground}
          onLayout={() => {
            focusOnMarkers();
          }}>
          {transactionDetail?.result[0]?.bookingId?.isKeyAtPickupLocation ===
            'No' &&
            transactionDetail?.result[0]?.bookingId?.status !==
              'InProgress' && (
              <Marker
                key={'1'}
                zIndex={2}
                identifier={'1'}
                coordinate={{
                  latitude:
                    transactionDetail?.result[0]?.bookingId?.pickupKeys
                      ?.location?.coordinates[1],
                  longitude:
                    transactionDetail?.result[0]?.bookingId?.pickupKeys
                      ?.location?.coordinates[0],
                }}
                anchor={{x: 0.11, y: 1.002}}>
                <MarkerComponent
                  type="key-pickup"
                  location={
                    transactionDetail?.result[0]?.bookingId?.pickupKeys?.address
                  }
                />
              </Marker>
            )}
          <Marker
            key={'2'}
            zIndex={4}
            identifier={'2'}
            coordinate={{
              latitude:
                transactionDetail?.result[0]?.bookingId?.pickup?.location
                  ?.coordinates[1],
              longitude:
                transactionDetail?.result[0]?.bookingId?.pickup?.location
                  ?.coordinates[0],
            }}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent
              type="vehicle-pickup"
              location={
                transactionDetail?.result[0]?.bookingId?.pickup?.address
              }
            />
          </Marker>
          <Marker
            key={'3'}
            zIndex={6}
            identifier={'3'}
            coordinate={{
              latitude:
                transactionDetail?.result[0]?.bookingId?.dropoff?.location
                  .coordinates[1],
              longitude:
                transactionDetail?.result[0]?.bookingId?.dropoff?.location
                  .coordinates[0],
            }}
            anchor={{x: 0.11, y: 1.002}}>
            <MarkerComponent
              type="vehicle-dropoff"
              location={
                transactionDetail?.result[0]?.bookingId?.dropoff?.address
              }
            />
          </Marker>
          {transactionDetail?.result[0]?.bookingId?.isKeyAtPickupLocation !==
            'Yes' && (
            <CustomerMapDirectoinView
              origin={{
                latitude:
                  transactionDetail?.result[0]?.bookingId?.pickupKeys?.location
                    ?.coordinates[1],
                longitude:
                  transactionDetail?.result[0]?.bookingId?.pickupKeys?.location
                    ?.coordinates[0],
              }}
              strokeColor={'red'}
              destination={{
                latitude:
                  transactionDetail?.result[0]?.bookingId?.pickup?.location
                    ?.coordinates[1],
                longitude:
                  transactionDetail?.result[0]?.bookingId?.pickup?.location
                    ?.coordinates[0],
              }}
              // mapView={mapView}
              onReady={result => {}}
            />
          )}
          <CustomerMapDirectoinView
            origin={{
              latitude:
                transactionDetail?.result[0]?.bookingId?.pickup?.location
                  ?.coordinates[1],
              longitude:
                transactionDetail?.result[0]?.bookingId?.pickup?.location
                  ?.coordinates[0],
            }}
            strokeColor={'green'}
            destination={{
              latitude:
                transactionDetail?.result[0]?.bookingId?.dropoff?.location
                  ?.coordinates[1],
              longitude:
                transactionDetail?.result[0]?.bookingId?.dropoff?.location
                  ?.coordinates[0],
            }}
            // mapView={mapView}
            onReady={result => {}}
          />
        </MapView>
      )}
      <BottomSheet
        index={1}
        detached={true}
        backgroundStyle={{backgroundColor: '#F8F8FF'}}
        snapPoints={[
          height < 700 ? responsiveHeight(17) : responsiveHeight(16),
          iphoneSmallScreenHeightGet(),
        ]}>
        <View style={styles.bottomSheetMainContainer}>
          <View
            style={[
              styles.transactionBlueContainer,
              {
                backgroundColor:
                  value?.action === 'Refund'
                    ? 'grey'
                    : AppColor.defaultBackground,
              },
            ]}>
            <Text style={styles.transactionHeader}>Transaction</Text>
            <Text style={styles.amountText}>
              £
              {value?.quoteId?.price_after_discount
                ? `${
                    tipDetail?.amount
                      ? totalTransactionWithFee + tipDetail?.amount
                      : totalTransactionWithFee
                  }`
                : value?.amount?.toFixed(2)}
              {/* £{value?.amount?.toFixed(2)} */}
            </Text>
            {value?.action == 'Refund' ? (
              <Text style={styles.transactionHeader}>
                Your amount was refunded
              </Text>
            ) : (
              <Text style={styles.transactionHeader}>
                You have paid £
                {value?.quoteId?.price_after_discount
                  ? value?.quoteId?.price_after_discount
                  : value?.amount - WINCHIT_FEE}{' '}
                to {value?.driverId?.firstName}
              </Text>
            )}
          </View>
          <View style={styles.transactionDetailContainer}>
            <Text style={styles.transactionDetailsHeader}>
              Transaction Details
            </Text>
            <View style={styles.transactionDetailTextContainer}>
              <Text style={styles.detailText}>Subtotal</Text>
              <Text style={styles.detailText}>
                {/* £{couponDetail !== null ? Number(totalTransactionDetail?.amount - couponDetail?.amount)?.toFixed(2) : totalTransactionDetail?.amount?.toFixed(2)} */}
                {value?.quoteId?.price_after_discount
                  ? value?.quoteId?.price_after_discount
                  : `${totalTransactionDetail?.amount.toFixed(2)}`}
              </Text>
            </View>
            {tipDetail && (
              <View style={styles.transactionDetailTextContainer}>
                <Text style={styles.detailText}>Tip</Text>
                <Text style={styles.detailText}>
                  £{tipDetail?.amount.toFixed(2)}
                </Text>
              </View>
            )}
            {couponDetail && (
              <View style={styles.transactionDetailTextContainer}>
                <Text style={styles.detailText}>
                  Discount{' '}
                  {couponCode && (
                    <Text style={styles.couponCodeText}>
                      (Code: {couponCode?.code})
                    </Text>
                  )}
                </Text>
                <Text style={styles.detailText}>
                  - £{couponDetail?.amount.toFixed(2)}
                </Text>
              </View>
            )}
            {feeDetail && (
              <View style={styles.transactionDetailTextContainer}>
                <Text style={styles.detailText}>Fee</Text>
                <Text style={styles.detailText}>
                  £{feeDetail?.amount.toFixed(2)}
                </Text>
              </View>
            )}
            {value?.action == 'Refund' && (
              <View
                style={[styles.transactionDetailTextContainer, {marginTop: 5}]}>
                <Text style={styles.transactionDetailsHeader}>
                  {'Cancellation Fee'}
                </Text>
                <Text style={styles.transactionDetailsHeader}>
                  - £{/* {value?.amount.toFixed(2)} */}
                  {value?.quoteId?.price_after_discount
                    ? `${totalTransactionDetail?.amount.toFixed(2)}` -
                      `${total.toFixed(2)}`
                    : `${totalTransactionDetail?.amount.toFixed(2)}` -
                      `${total.toFixed(2)}`}
                </Text>
              </View>
            )}
            <View
              style={[styles.transactionDetailTextContainer, {marginTop: 5}]}>
              <Text style={styles.transactionDetailsHeader}>
                {value?.action == 'Refund' ? 'Total Refund' : 'Total Paid'}
              </Text>
              <Text style={styles.transactionDetailsHeader}>
                £
                {value?.quoteId?.price_after_discount && tipDetail?.amount
                  ? `${(total + tipDetail?.amount).toFixed(2)}`
                  : value?.quoteId?.price_after_discount
                  ? total.toFixed(2)
                  : value?.amount.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
};
const mapStateToProps = state => {
  return {
    userData: state.userReducer,
    location: state.locationReducer,
  };
};
export default connect(mapStateToProps)(TransactionDetailScreen);
