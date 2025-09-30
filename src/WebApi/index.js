import { BASEURL, ENDPOINTS } from "../config/Config";
import AsyncStorage from "@react-native-async-storage/async-storage";
export const addvechiletbDb = async (data, token) => {
  let Token = await AsyncStorage.getItem("token");
  
  return await fetch(BASEURL + ENDPOINTS.ADD_VECHILE, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Token}`,
      "Content-Type": "application/json",
    },
    body:JSON.stringify(data)
  })
}