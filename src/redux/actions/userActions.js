import {
  LOGIN,
  LOCAL_SIGNIN,
  SIGNUP,
  SETUSER,
  LOGOUT,
  SETCOUPON,
  SET_NOTIFICATION_STATUS,
} from '../types';

export const SignUpUser = () => {};

export const LoginUser = (token, verified) => {
  return {
    type: LOGIN,
    payload: {token, verified},
  };
};

export const setUserData = data => {
  // console.log('date in setuser data', data);
  return {
    type: SETUSER,
    payload: data,
  };
};

export const LocalSignIn = (token, verified) => {
  // console.log('data in local signin', token, verified);
  return {
    type: LOCAL_SIGNIN,
    payload: {token, verified},
  };
};

export const setCouponInUse = data => {
  return {
    type: SETCOUPON,
    payload: data,
  };
};
export const setNotificationStatus = data => {
  return {
    type: SET_NOTIFICATION_STATUS,
    payload: data,
  };
};
export const Logout = () => {};
