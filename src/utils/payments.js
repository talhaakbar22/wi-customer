// import { BASEURL, ENDPOINTS } from "../config/Config";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// export const fetchPaymentSheetParams = async (email, amount, myBookingId,bookingIdMongo) => {
//   let Token = await AsyncStorage.getItem("token");
//   return fetch(`${BASEURL}${ENDPOINTS.CREATE_PAYMENT_INTENT}/${bookingIdMongo}/${myBookingId}`, {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${Token}`,
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ email: email, amount: amount }),
//   });
// };
import { BASEURL, ENDPOINTS } from "../config/Config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export const fetchPaymentSheetParams = async (email, amount, myBookingId, bookingIdMongo) => {
  let Token = await AsyncStorage.getItem("token");
  return axios.post(`${BASEURL}${ENDPOINTS.CREATE_SETUP_INTENT}`, {
    email: email,
  }, {
    headers: {
      Authorization: `Bearer ${Token}`
    }
  })
};
export const instantFetchPaymentSheet = async (email, amount, myBookingId, bookingIdMongo) => {
  let Token = await AsyncStorage.getItem("token");
  return fetch(`${BASEURL}${ENDPOINTS.CREATE_PAYMENT_INTENT}/${bookingIdMongo}/${myBookingId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email: email, amount: amount }),
  });
};