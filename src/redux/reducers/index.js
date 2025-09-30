import { combineReducers } from "redux";
import userReducer from "./userReducer";
import vechileReducer from "./vechileReducer";
import fcmReducer from "./fcmReducer";
import locationReducer from "./locationReducer";
import alertStatusReducer from "./alert-status-reducer";
import nowStatusReducer from "./now-status-reducer";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist'
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['location']
};
const RootReducers = combineReducers({
  userReducer: persistReducer(persistConfig, userReducer),
  vechileReducer: persistReducer(persistConfig, vechileReducer),
  fcmReducer: persistReducer(persistConfig, fcmReducer),
  locationReducer: persistReducer(persistConfig, locationReducer),
  alertStatusReducer: persistReducer(persistConfig, alertStatusReducer),
  nowStatusReducer: persistReducer(persistConfig, nowStatusReducer),

})

export default RootReducers