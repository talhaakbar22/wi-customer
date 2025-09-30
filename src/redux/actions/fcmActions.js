import { GET_FCM, SET_FCM } from "../types";

    export const GetFcmToken =  (fcmToken) => {
        return {
          type:SET_FCM,
          payload:fcmToken
        }
    }