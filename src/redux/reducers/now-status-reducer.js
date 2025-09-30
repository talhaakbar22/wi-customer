import { SET_NOW_BTN_DISABLE } from "../types"

const INITIAL_STATE = {
    nowStatus: false
};

export default (state = INITIAL_STATE, action) => {

    switch (action.type) {
        case SET_NOW_BTN_DISABLE:
            return {
                ...state,
                nowStatus: action.payload,
            }
        default:
            return state;
    }
};