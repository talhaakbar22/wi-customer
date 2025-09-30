import { SET_ALERT_STATUS } from "../types"

const INITIAL_STATE = {
    alertStatus: false
};

export default (state = INITIAL_STATE, action) => {

    switch (action.type) {
        case SET_ALERT_STATUS:
            return {
                ...state,
                alertStatus: action.payload,
            }
        default:
            return state;
    }
};