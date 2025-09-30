import { LOGIN, LOCAL_SIGNIN, SIGNUP, SETUSER, LOGOUT, SETCOUPON, SET_NOTIFICATION_STATUS } from "../types"

const INITIAL_STATE = {
    user: null,
    token: null,
    verified: false,
    couponInUse: null,
    notificationStatus: false,
};

export default (state = INITIAL_STATE, action) => {

    switch (action.type) {
        case LOGIN:
            return {
                ...state,
                token: action.payload.token,
                verified: action.payload.verified
            }
        case LOCAL_SIGNIN:
            return {
                ...state,
                token: action.payload.token,
                verified: action.payload.verified
            };
        case SETUSER:
            return {
                ...state,
                user: action.payload
            }
        case SIGNUP:
            return {
                ...state,
                user: action.payload
            }
        case SETCOUPON:
            return {
                ...state,
                couponInUse: action.payload
            }
        case SET_NOTIFICATION_STATUS:
            return {
                ...state,
                notificationStatus: action.payload
            }
        case LOGOUT: {
            return {
                ...state,
                user: null,
                token: null,
                verified: false
            }
        }
        default:
            return state;
    }
};