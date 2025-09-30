import React, {useEffect} from 'react';
import Router from './src/router/Router';
import {StripeProvider} from '@stripe/stripe-react-native';
import {STRIPE_PUBKEY} from './src/config/Config';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {store, persistor} from './src/redux/store';
import {StatusBar} from 'react-native';
import {AppColor} from './src/constants/Colors';
import {LogBox} from 'react-native';
import OfflineNotice from './src/components/offline-notice/OfflineNotice';
import VersionUpdateNotice from './src/components/VersionUpdateNotice/VersionUpdateNotice';
// import remoteConfig from '@react-native-firebase/remote-config';
// import SplashScreen from 'react-native-splash-screen';
function App() {
  LogBox.ignoreAllLogs();
  // useEffect(() => {
  //   SplashScreen.hide();
  // }, []);
  // const awesomeNewFeature = remoteConfig().getValue('changeBgColor');
  // useEffect(() => {}, []);

  return (
    <Provider store={store}>
      <StatusBar backgroundColor={AppColor.defaultBackground} />
      <PersistGate loading={null} persistor={persistor}>
        <StripeProvider
          publishableKey={STRIPE_PUBKEY}
          merchantIdentifier="merchant.winchitapp.pay">
          <OfflineNotice />
          <VersionUpdateNotice />
          <Router />
        </StripeProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
