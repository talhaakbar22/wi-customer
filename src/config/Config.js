// Dev Setup
export const APPENV = 'dev';
export const BASEURL = 'https://wi-dev.code-freaks.com/api/';
export const STRIPE_PUBKEY =
  'pk_test_51LD7h3FNIGyoAxMv3WS8SemOILD4tvWVEvgQakp18PW1yc114vF9MSue0z3PpXYUaQobnmjAQZD4TR22ha8TZKaT00W6ZXFHmN';
export const Path_Firebase = '/dev';
export const ANDROID_APP_VERSION = '1.6';
export const IOS_APP_VERSION = '1.6';

// Live Setup
// export const APPENV = 'prod';
// export const BASEURL = 'https://app.winchit.co/api/';
// export const STRIPE_PUBKEY =
//   'pk_live_51LD7h3FNIGyoAxMvC4rJJ4udwVYmJRSIFcxsPIUGjlk82LaR3PzozJUfEqZYR1NMLIkdDTRt2l8qGPu6LYQ0xbDA00j8dtPTGe';
// export const Path_Firebase = '';
// export const ANDROID_APP_VERSION = '2.4';
// export const IOS_APP_VERSION = '2.5';
export const GOOGLE_MAPS_APIKEY = 'AIzaSyAddVCavPdjNEvqvaBRnBypYBBz5xLcbqQ';
// export const GOOGLE_MAPS_APIKEY = 'AIzaSyBgh2K_7fdffPCOJvNMS3LaYzRCY_o6Jvk';
// export const GOOGLE_MAPS_APIKEY = 'AIzaSyAvMJQfSi7KEWnICftMup-QuqjEcSIGgp0';
export const WINCHIT_FEE = 5;
export const ENDPOINTS = {
  LOGIN: 'customer/auth/login/local',
  GET_PROFILE: 'profile/self',
  FETCH_OTP: 'customer/auth/otp',
  UPDATE_FCM: 'customer/updatefcm',
  GET_VEHICLES: 'customer/vehicles/userVehicles',
  GET_VECHILE_DEAILS: 'customer/vehicles/getVehicle',
  GET_NEARBY_DRIVERS: 'customer/users/get-near-by-drivers',
  ADD_VECHILE: 'customer/vehicles/addVehicle',
  UPDATE_VECHILE: 'customer/vehicles/updateVehicle',
  DELETE_VECHILE: 'customer/vehicles/deleteVehicle',
  ADD_NEW_BREAKDOWN_REQUEST: 'customer/request/breakdown/rides/new',
  CANCEL_BREAKDOWN_REQUEST: 'customer/request/breakdown/rides/cancel',
  CANCEL_RELOCATE_REQUEST: 'customer/relocate/rides/cancel',
  EXPIRE_BREAKDOWN_REQUEST: 'customer/request/breakdown/rides/expired',
  EXPIRE_RELOCATE_NOW_REQUEST: 'customer/relocate/rides/expired/',
  ACCEPT_BREAKDOWN_QUOTE: 'customer/breakdown/quotes/acceptQuote',
  ACCEPT_RELOCATION_QUOTE: 'customer/relocate/quotes/acceptQuote',
  REJECT_BREAKDOWN_QUOTE: 'customer/breakdown/quotes/rejectQuote',
  REJECT_RELOCATION_QUOTE: 'customer/relocate/quotes/rejectQuote',
  EXPIRED_RELOCATION_QUOTE: 'customer/relocate/quotes/expiredQuote',
  ADD_NEW_RELOCATION_REQUEST: 'customer/relocate/rides/new',
  CUSTOMER_GET_INPROGRESS_DRIVER: 'customer/requests/getAllInprogressRequests',
  CUSTIMER_GET_ALL_BOOKING_HISTORY: 'customer/myJourneys/all',
  CUSTIMER_GET_ALL_RESCHEDULE_HISTORY:
    'customer/relocate/rides/getAllRelocateScheduledRequests',
  CUSTOMET_GET_QUOTES_AGAINST_RELOCATE_SCHEDULE: 'customer/requests/getQuotes',
  REGISTER_FACEBOOK: 'customer/users/facebook/register',
  GOOGLE: 'customer/users/google/register',
  APPLE: 'customer/users/apple/register',
  CUSTOMER_RATINGS: 'customer/ratings/',
  MY_JOURNEYS: 'customer/myjourneys/all',
  SEND_OTP: 'password/forgotpassword/otp',
  FORGOT_PASS: 'password/forgotpassword/change',
  SAVED_ADDRESS: 'customer/savedPlaces/add',
  GET_USER: 'users/',
  CREATE_PAYMENT_INTENT: 'customer/payments/create-payment-intent',
  CREATE_SETUP_INTENT: 'customer/payments/create-setup-intent',
  RATE_CUSTOMER_DRIVER: 'customer/ratings',
  CUSTOMER_GET_BOOKING_FROM_NOTIFICATION: 'request/getRequest',
  CUSTOMER_GET_QUOTE_FROM_NOTIFICATION: 'quote/getQuote',
  NOTIFICATION_BEFORE_ARRIVING:
    'customer/request/breakdown/rides/notification_before_arriving',
  DRIVER_ARRIVED_TO_KEYS_LOCATION: 'driver/relocate/rides/arrived',
  NOTIFICATION_REQUEST_HAS_TIMED_OUT:
    'customer/request/breakdown/rides/notification_request_has_timed_out',
  GET_BOOKING_LOG: 'driver/pinRequest/getCompletedBookingLog',
  UPDATE_PASSWORD: 'password/change',
  UPDATE_PROFILE: 'customer/users/updateCustomer',
  DELETE_CUSTOMER: 'customer/users/deleteCustomer',
  UPDATE_PROFILE_PICTURE: 'upload/profile/image',
  LOGOUT: 'users/logout/user-logout',
  GET_NEXT_SCHEDULED_RIDE: 'customer/relocate/rides/get-next-ride',
  GET_CUSTOMER_TRANSACTIONS:
    'customer/transactions/transactionsForCustomer?limit=1000',
  GET_TRANSACTION_DETAIL: 'customer/transactions/bookingTransactionsDetail/',
  GET_QUOTE_DETAILS: 'quote/getSingleQuote/',
  ACCEPT_RESCHEDULE_REQUEST: 'customer/requests/reschedule-request-accept/',
  EDIT_RELOCATE_RIDE: 'customer/relocate/rides/update-ride',
  VALIDATE_DISCOUNT_CODE: 'customer/coupon/validate-coupon',
  GET_DISCOUNT_CODE_DETAILS: 'customer/coupon/get-coupon',
  GET_DISCOUNT_CODE_DETAILS_BY_ID: 'customer/coupon/get-coupon-by-id',
  // Auth-Register APIs
  REGISTER_STEP_1: 'customer/users/register',
  REGISTER_STEP_3: 'customer/users/update-customer-onboarding',
  // Chat Notification API
  SEND_CHAT_NOTIFICATION: 'request/sendChatNotification',
  SEND_CHAT_SUPPORT_NOTIFICATION: 'request/sendSupportChatNotification',
  SEND_CHAT_SUPPORT_START_NOTIFICATION:
    'request/sendSupportStartChatNotification',
  GET_USER_NOTIFICATIONS: 'notifications/get-notification-list',
  GET_UNREAD_NOTIFICATION_COUNT: 'notifications/unread-notification-count',
  SET_NOTIFICATION_TRUE: 'notifications/read-notification?notification_id=',
  READ_ALL_NOTIFICATION: 'notifications/read-all-notification',
};
