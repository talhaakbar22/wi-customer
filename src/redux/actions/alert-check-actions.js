import { SET_ALERT_STATUS } from "../types";

export const setAlertStatus = (status,) => {
  return {
    type: SET_ALERT_STATUS,
    payload: status,
  }
}