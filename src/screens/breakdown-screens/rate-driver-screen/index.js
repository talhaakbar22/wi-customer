// Libraries
import React, { useEffect, useState } from "react";
import { View, } from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { instantFetchPaymentSheet } from "../../../utils/payments";
import { initPaymentSheet, presentPaymentSheet, } from "@stripe/stripe-react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { connect } from "react-redux";
import { CommonActions } from "@react-navigation/native";
import axios from "axios";
// Constants
import mapStyle from "../../../constants/mapsstyles";
import { BASEURL, ENDPOINTS } from "../../../config/Config";
import screen_routes from "../../../config/screen_routes";
import styles from "./styles";
import RouteNames from "../../../constants/route-names";
// Helpers
import { axiosHandleError } from "../../../utils/helperFunctions";
// Components
import TopBar from "../../../components/top-bar-header";
import RateDriverModal from "../../../components/rating-modal";

const RateDriverScreen = ({ navigation, route, userData, location, vehicles }) => {
  const { quote, requestId, driver, parentNode } = route.params
  const [isLoading, setIsLoading] = useState(false)
  const [tipAmount, setTipAmount] = useState(null)
  const [rating, setRating] = useState('')
  const [review, setReview] = useState('')
  const [quoteMongoDbId, setQuoteMongoDbId] = useState(null)
  const [quoteFirebaseId, setQuoteFirebaseId] = useState(null)
  const onTipAmountChange = (type) => {
    if (type !== "back") {
      if (tipAmount === null) {
        setTipAmount(type)
      } else {
        if (type == ".") {
          if (!(tipAmount.includes("."))) {
            setTipAmount(tipAmount + type)
          }
        } else {
          setTipAmount(tipAmount + type)
        }
      }
    } else {
      if (tipAmount !== 0 && tipAmount !== null) {
        setTipAmount(tipAmount.slice(0, -1))
      } else {
        setTipAmount(null)
      }
    }
  }
  const callReviewSubmitApi = async () => {
    try {
      setIsLoading(true)
      const url = `${BASEURL}${ENDPOINTS.RATE_CUSTOMER_DRIVER}/${quoteMongoDbId}/${quoteFirebaseId}`
      const { data } = await axios.post(url, {
        comment: review,
        rating: rating,
        tip: tipAmount
      }, {
        headers: {
          Authorization: `Bearer ${userData.token}`
        }
      })
      console.log(data,quoteMongoDbId,'asd')
      await AsyncStorage.multiRemove([
        screen_routes.relocation_request,
        screen_routes.relocation_request_object,
        screen_routes.relocation_request_object_id,
        screen_routes.relocation_request_time,
        screen_routes.relocation_now_object,
        screen_routes.relocation_now_request
      ])
      setIsLoading(false)
      navigation.dispatch(CommonActions.reset({
        index: 0,
        routes: [{
          name: RouteNames.dashboard
        }]
      }))
    } catch (error) {
      setIsLoading(false)
      axiosHandleError(error, 'An error occured while submitting review\nPlease try again')
    }
  }
  const onSubmitRatingPress = async () => {
    try {
      if (rating == 0) {
        alert('Please rate the driver')
      } else {
        if (parseInt(tipAmount) > 0) {
          setIsLoading(true)
          const { email } = userData.user
          instantFetchPaymentSheet(email, String(tipAmount), quoteFirebaseId, quoteMongoDbId)
            .then(response => {
              return response.json()
            })
            .then(async data => {
              const { paymentIntent, ephemeralKey, customer } = data
              const { error } = await initPaymentSheet({
                customerId: customer,
                customerEphemeralKeySecret: ephemeralKey,
                paymentIntentClientSecret: paymentIntent,
                customFlow: false,
                merchantDisplayName: "Winchit",
                applePay: true,
                merchantCountryCode: "GB",
                style: "automatic",
                googlePay: true,
                testEnv: true,
                primaryButtonColor: "#635BFF", // Blurple
              })
              if (!error) {
                const { error } = await presentPaymentSheet();
                if (error) {
                  setIsLoading(false)
                } else {
                  callReviewSubmitApi()
                }
              } else {
                setIsLoading(false)
              }
            })

        } else {
          callReviewSubmitApi()
        }
      }
    } catch (error) {
      setIsLoading(false)
      axiosHandleError(error, 'An error occured while submitting review\nPlease try again')
    }

  }
  useEffect(() => {
    if (parentNode == '/relocation_reviews') {
      setQuoteMongoDbId(quote.requestId)
      setQuoteFirebaseId(quote.relocateRequestId)
    } else if (parentNode == '/relocation_schedule') {
      setQuoteMongoDbId(quote._id)
      setQuoteFirebaseId(quote.firebase_id)
    } else {
      setQuoteMongoDbId(quote.quote.requestId)
      setQuoteFirebaseId(requestId)
    }
  }, [])
  return (
    <KeyboardAwareScrollView keyboardShouldPersistTaps={"handled"} contentContainerStyle={styles.scrollViewContainer} >
      <RateDriverModal
        driver={driver}
        rating={rating}
        onFinishRating={setRating}
        review={review}
        setReview={setReview}
        tipAmount={tipAmount}
        setTipAmount={setTipAmount}
        isLoading={isLoading}
        submitRating={onSubmitRatingPress}
        customTipEnter={onTipAmountChange}
      />
    </KeyboardAwareScrollView>
  );
};

const mapStateToProps = state => {
  return {
    userData: state.userReducer,
    vehicles: state.vechileReducer,
    location: state.locationReducer
  }
};
const actions = {};
export default connect(mapStateToProps, actions)(RateDriverScreen)