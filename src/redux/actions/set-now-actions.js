import { SET_NOW_BTN_DISABLE } from "../types";

export const setNowStatus = (status,) => {
  return {
    type: SET_NOW_BTN_DISABLE,
    payload: status,
  }
}