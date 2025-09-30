import { SET_FCM, GET_FCM } from "../types"

const INITIAL_STATE = {
  fcmToken:null
};
  
    export default (state = INITIAL_STATE, action) => {
      
        switch (action.type) {
            case SET_FCM: 
                return {
                    ...state,
                   fcmToken:action.payload
                }
            case GET_FCM:
                return {
                    ...state, 
                    fcmToken:action.payload
                };
            default:
                return state;
        }
    };