// Libraries
import * as React from 'react';
import {Dimensions, SafeAreaView} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {TabBar, SceneMap, TabView} from 'react-native-tab-view';
import {responsiveHeight} from 'react-native-responsive-dimensions';
// Constants
import {AppColor} from '../../constants/Colors';
const {height, width} = Dimensions.get('screen');
const initialLayout = {
  height: 0,
  width: Dimensions.get('window').width,
};
import {BASEURL, ENDPOINTS} from '../../config/Config';
import styles from './styles';
import RouteNames from '../../constants/route-names';
// Helpers
// Components
import Cancelled from './booking-tabs/cancelled-tab';
import Completed from './booking-tabs/completed-tab';
import QuoteSent from './booking-tabs/quote-sent-tab';
import Scheduled from './booking-tabs/scheduled-tab';
import Expired from './booking-tabs/expired-tab';
import HeaderTitle from '../../components/header-title';
import Loader from '../../components/loader';

export default class MyBookings extends React.Component {
  constructor(props) {
    super(props);
  }
  state = {
    index: 0,
    routes: [
      {key: 'second', title: 'Scheduled'},
      {key: 'third', title: 'Pending'},
      {key: 'fourth', title: 'Cancelled'},
      {key: 'fifth', title: 'Expired'},
      {key: 'first', title: 'Completed'},
    ],
    loading: true,
    cancelledRequests: [],
    completedRequests: [],
    scheduledRequests: [],
    pendingRequests: [],
    expired: [],
  };

  FirstRoute = () => {
    return (
      <Completed
        onPress={data => {
          this.props.navigation.navigate(
            RouteNames.relocateLaterRequestDetailScreen,
            {item: data},
          );
        }}
        data={this.state.completedRequests}
      />
    );
  };
  SecondRoute = () => (
    <Scheduled
      onPress={data => {
        this.props.navigation.navigate(
          RouteNames.relocateLaterRequestDetailScreen,
          {item: data},
        );
      }}
      data={this.state.scheduledRequests}
    />
  );
  ThirdRoute = () => (
    <QuoteSent
      onPress={data => {
        this.props.navigation.navigate(
          RouteNames.relocateLaterRequestDetailScreen,
          {item: data},
        );
      }}
      data={this.state.pendingRequests}
    />
  );
  ForthRoute = () => {
    return (
      <Cancelled
        onPress={data => {
          this.props.navigation.navigate(
            RouteNames.relocateLaterRequestDetailScreen,
            {item: data},
          );
        }}
        data={this.state.cancelledRequests}
      />
    );
  };
  FifthRoute = () => {
    return (
      <Expired
        onPress={data => {
          console.log('fifth route pressed line 100 inside my bookings');
          this.props.navigation.navigate(
            RouteNames.relocateLaterRequestDetailScreen,
            {item: data},
          );
        }}
        data={this.state.expired}
      />
    );
  };

  getQuotes = token => {
    var requestOptions = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      redirect: 'follow',
    };
    fetch(
      `${BASEURL}${ENDPOINTS.CUSTIMER_GET_ALL_BOOKING_HISTORY}`,
      requestOptions,
    )
      .then(response => response.json())
      .then(result => {
        console.log('----------------my booking----------------');
        console.log(
          'result.data.scheduled',
          JSON.stringify(result.data.scheduled),
        );
        this.setState({
          cancelledRequests: result.data.cancelled,
          scheduledRequests: result.data.scheduled,
          pendingRequests: result.data.pending,
          completedRequests: result.data.completed,
          expired: result.data.expired,
          loading: false,
        });
      })
      .catch(error => {});
  };

  componentDidMount() {
    this.init();
  }

  async init() {
    let Token = await AsyncStorage.getItem('token');

    this.props.navigation.addListener('didFocus', async () => {
      let Token = await AsyncStorage.getItem('token');
      this.setState({
        loading: true,
        cancelledRequests: [],
        completedRequests: [],
        scheduledRequests: [],
        pendingRequests: [],
        expired: [],
      });

      this.getQuotes(Token);
    });
    this.getQuotes(Token);
  }
  _handleIndexChange = index => this.setState({index});

  _renderScene = SceneMap({
    first: this.FirstRoute,
    second: this.SecondRoute,
    third: this.ThirdRoute,
    fourth: this.ForthRoute,
    fifth: this.FifthRoute,
  });

  render() {
    if (this.state.loading) {
      return <Loader isLoading={true} top={responsiveHeight(40)} />;
    }
    return (
      <SafeAreaView style={styles.background}>
        <HeaderTitle
          title="My bookings"
          onPress={() => {
            this.props.navigation.goBack();
          }}
        />

        <TabView
          style={styles.container}
          navigationState={this.state}
          renderScene={this._renderScene}
          onIndexChange={this._handleIndexChange}
          initialLayout={initialLayout}
          tabBarPosition={'top'}
          renderTabBar={props => (
            <TabBar
              scrollEnabled
              {...props}
              activeColor={AppColor.defaultBackground}
              inactiveColor="#91C2FC"
              tabStyle={{
                alignSelf: 'center',
                padding: 1,
                paddingVertical: height * 0.01,
              }}
              indicatorStyle={{
                backgroundColor: AppColor.defaultBackground,
                borderRadius: 150,
              }}
              labelStyle={{
                fontSize: width * 0.031,
              }}
              style={{
                backgroundColor: '#fff',
                width: '100%',
                alignSelf: 'center',
                borderColor: AppColor.greyColor,
                borderBottomWidth: 0.2,
              }}
            />
          )}
        />
        <Loader isLoading={this.state.loading} top={responsiveHeight(40)} />
      </SafeAreaView>
    );
  }
}
