// generate a number between 999 to 9999 (a 4 digit number)
import {APPENV, GOOGLE_MAPS_APIKEY} from '../config/Config';
export const generatePinCode = () =>
  (Math.floor(Math.random() * 10000) + 10000).toString().substring(1);
import axios from 'axios';
export const getPlaceNameFromLatLong = (lat, long) => {
  return new Promise((resolve, reject) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${long}&key=${GOOGLE_MAPS_APIKEY}`;
    axios.get(url).then(response => {
      if (response.data.status == 'OK') resolve(response.data.results[0]);
    });
    // fetch(``)
    //   .then((response) => {
    //     response.json().then((res) => {
    //       if (res.status === "OK") {
    //         resolve(res.results[0])
    //         // this.setState({
    //         //   pickuplocationname: res.results[0].formatted_address,
    //         //   autoFillLoading: false,
    //         //   autoFillListShow: false,
    //         //   pickuplocation: {
    //         //     latitude: lat,
    //         //     longitude: long,
    //         //   },
    //         //   PlacesList: [],
    //         //   loading: false
    //         // });

    //       }
    //     });
    //   })
    //   .catch((error) => {
    //   });
  });
};
export const getLatLongFromPlaceName = address => {
  return new Promise((resolve, reject) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${address}&key=${GOOGLE_MAPS_APIKEY}`;
    axios.get(url).then(response => {
      if (response.data.status == 'OK') resolve(response.data.results[0]);
    });
    // fetch(``)
    //   .then((response) => {
    //     response.json().then((res) => {
    //       if (res.status === "OK") {
    //         resolve(res.results[0])
    //       }
    //     })
    //   })
    //   .catch((error) => {
    //     alert("getLatLongFromPlaceName error" + error);
    //   });
  });
};
export const getEtaFromLatLongs = (pickupLocation, dropoffLocation) => {
  console.log(
    'picuplocation and dropofflocation inside the helper function',
    pickupLocation,
    dropoffLocation,
  );
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${pickupLocation.latitude},${pickupLocation.longitude}&destinations=${dropoffLocation.latitude},${dropoffLocation.longitude}&key=${GOOGLE_MAPS_APIKEY}`;
  return new Promise(resolve => {
    axios.get(url).then(response => {
      console.log(
        'this is response in our helper function to calculate eta',
        response.data.rows[0].elements[0].duration.value,
      );
      resolve(response.data.rows[0].elements[0].duration.value);
    });
  });
};
export const searchPlacesApi = (text, location) => {
  console.log(APPENV);
  return new Promise((resolve, reject) => {
    const url =
      // APPENV === 'dev'
      //   ?
      `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&key=${GOOGLE_MAPS_APIKEY}&location=${location?.latitude},${location?.longitude}&radius=16000`;
    // : `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&key=${GOOGLE_MAPS_APIKEY}&location=${location?.latitude},${location?.longitude}&radius=16000&components=country:uk`;
    axios.get(url).then(response => {
      if (response.data.status == 'OK') {
        resolve(response.data.predictions.slice(0, 3));
      }
    });
  });
};
export const fancyTimeFormat = duration => {
  var mins = ~~((duration % 3600) / 60);
  var secs = ~~duration % 60;
  var ret = '';
  ret += '' + mins + ' mins ' + (secs < 10 ? '0' : '');
  ret += '' + secs + ' secs ';
  return ret;
};
export const minutesIntoHoursAndMinutes = n => {
  var num = n;
  var hours = num / 60;
  var rhours = Math.floor(hours);
  var minutes = (hours - rhours) * 60;
  var rminutes = Math.round(minutes);
  return rhours > 0
    ? rhours + (rhours > 1 ? ' hours ' : ' hour ')
    : '' + rminutes > 0
    ? rminutes + (rminutes > 1 ? ' mins' : ' min')
    : '1 min';
};
export const axiosHandleError = (error, alertText) => {
  if (error.response) {
    // Request made and server responded
    console.log(error.response.data);
    console.log(error.response.status);
    console.log(error.response.headers);
  } else if (error.request) {
    // The request was made but no response was received
    console.log(error.request);
  } else {
    // Something happened in setting up the request that triggered an Error
    console.log('Error', error.message);
  }
  alert(alertText);
};
export const checkWhiteSpaces = str => {
  return str.trim().length === 0;
};
export const validatePassword = password => {
  let check = /^(?=.*\d)(?=.*[a-z])(?=.*[a-zA-Z]).{6,}$/;
  // let check = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  if (check.test(password)) {
    return true;
  } else {
    return false;
  }
};
export const returnProperEtaTime = (time, type) => {
  if (type == 'hours') {
    if (time > 0) {
      if (time == 1) {
        return time + ' hr';
      } else {
        return time + ' hrs';
      }
    } else {
      return '';
    }
  } else if (type == 'mins') {
    if (time > 0) {
      if (time == 1) {
        return time + ' min';
      } else {
        return time + ' mins';
      }
    } else {
      return '';
    }
  }
};
export const calculateDiscount = (amount, discountType, discountAmount) => {
  if (discountType == 'percentage') {
    const temp = (amount / 100) * discountAmount;
    return amount - temp;
  } else if (discountType == 'fixed') {
    const temp = amount - discountAmount;
    return temp;
  } else return amount;
};

export const returnShortId = id => {
  if (!id) return '';
  const substring = id.substring(id.length - 7);
  const first = substring.slice(0, 2).toUpperCase();
  const second = id.substring(id.length - 5).toUpperCase();
  return String(first + '-' + second);
};
