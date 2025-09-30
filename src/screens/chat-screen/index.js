// Libraries
import React, { useState, useEffect, useCallback } from "react";
import { Alert, SafeAreaView, View, } from "react-native";
import { GiftedChat, } from "react-native-gifted-chat";
import database from "@react-native-firebase/database";
import { CommonActions } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import { responsiveHeight } from "react-native-responsive-dimensions";
import axios from "axios";
// Constants
import { BASEURL, ENDPOINTS, Path_Firebase } from "../../config/Config";
import styles from './styles'
// Helpers
import { axiosHandleError } from "../../utils/helperFunctions";
// Components
import Loader from "../../components/loader";
import ChatBubble from "../../components/gifted-chat-components/chat-bubble";
import InputToolBarComposer from "../../components/gifted-chat-components/composer";
import InputToolBar from "../../components/gifted-chat-components/input-toolbar";
import ScrollToBottom from "../../components/gifted-chat-components/scroll-to-bottom";
import SendButton from "../../components/gifted-chat-components/send-button";
import SystemMessage from "../../components/gifted-chat-components/system-message";
import RouteNames from "../../constants/route-names";

const ChatScreen = ({ navigation, route, }) => {
  const { breakdownRequestId, refCollection, relocateRequestId } = route.params;
  const { user, token } = useSelector(state => state.userReducer)
  const [messages, setMessages] = useState([])
  const [showAcceptRejectButton, setShowAcceptRejectButton] = useState(false)
  const [driver_id, setDriver_id] = useState('')
  // const customerId = user._id
  const [done, setIsDone] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const setMessagesAsRead = () => {
    setIsDone(true)
    let driverId = ''
    const promise = new Promise((resolve) => {
      database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}` + refCollection + relocateRequestId).once("value", (snapshot) => {
        driverId = snapshot.val().driverId
        setDriver_id(driverId)
        resolve()
      });
    })
    promise.then(() => {
      database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + breakdownRequestId).orderByChild('user/_id').equalTo(driverId).on('value', async (snapshot) => {
        if (snapshot.hasChildren()) {
          const promises = []
          snapshot.forEach(child => {
            const str = child.ref.toString()
            const n = str.lastIndexOf('/')
            if (child.val().user?._id == driverId) {
              database()
                .ref(`${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + breakdownRequestId + '/' + str.substring(n + 1))
                .update({
                  isRead: true
                })
              promises.push(new Promise(resolve => {
                resolve()
              }))
            }
          })
        }
      })
    })
  }
  useEffect(() => {
    if (!done) {
      setMessagesAsRead()
    }
    database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + breakdownRequestId).on("child_added", (snapshot) => appendMessageToGiftedChat([snapshot.val()]))
    return () => {
      database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + breakdownRequestId).orderByChild('user/_id').equalTo(driver_id).off('value')
      database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + breakdownRequestId).off("child_added");
    }
  }, [])
  const onSend = async (messages = []) => {
    const message = { ...messages[0], createdAt: new Date().toISOString(), isRead: false, }
    database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/chats/` + breakdownRequestId).push(message)
    try {
      console.log(`${BASEURL}${ENDPOINTS.SEND_CHAT_NOTIFICATION}/${breakdownRequestId}`)
      await axios.get(`${BASEURL}${ENDPOINTS.SEND_CHAT_NOTIFICATION}/${relocateRequestId}`, { headers: { Authorization: `Bearer ${token}` } })
    } catch (error) {
      // axiosHandleError(error, 'error')
    }
  }
  const appendMessageToGiftedChat = useCallback((messages = []) => {
    if (messages[0]?.type == 'RESCHEDULE_REQUEST_PENDING') setShowAcceptRejectButton(true)
    if (messages[0]?.type == 'RESCHEDULE_REQUEST_ACCEPT') setShowAcceptRejectButton(false)
    setMessages((previousMessages) => GiftedChat.append(previousMessages, messages, true))
  }, [])
  const cancelRequest = async (mongoDbId, firebaseId) => {
    try {
      setIsLoading(true)
      await axios.get(`${BASEURL}${ENDPOINTS.CANCEL_RELOCATE_REQUEST}/${mongoDbId}/${firebaseId}`, { headers: { Authorization: `Bearer ${token}` } })
      Alert.alert("Winch Cancelled", "Winch has been cancelled successfully", [
        {
          text: "OK",
          onPress: () => {
            navigation.dispatch(CommonActions.reset({
              index: 0,
              routes: [{
                name: RouteNames.dashboard
              }]
            }))
          }
        }
      ])
    } catch (error) {
      setIsLoading(false)
      axiosHandleError(error, 'An error occured while rejecting the new reschedule time\nPlease try again later')
    }

  }
  const onRejectPress = (mongoDbId, firebaseId) => {
    Alert.alert('Alert', 'Rejecting reschedule time will automatically cancel your winch.\nAre you sure you want to cancel?', [{
      text: 'Yes',
      onPress: () => {
        cancelRequest(mongoDbId, firebaseId)
      },
      style: 'default'
    }, {
      text: 'No',
      style: 'cancel'
    }])
  }
  const onAcceptPress = async (metaData) => {
    try {
      setIsLoading(true)
      await axios.post(`${BASEURL}${ENDPOINTS.ACCEPT_RESCHEDULE_REQUEST}${metaData?.requestId}`, { metaData: metaData }, { headers: { Authorization: `Bearer ${token}` } })
      setIsLoading(false)
      Alert.alert("Winch Rescheduled", `Winch has been rescheduled successfully and your driver has been informed.`, [
        {
          text: "OK",
        }
      ])
      navigation.dispatch(CommonActions.reset({
        index: 0,
        routes: [{
          name: RouteNames.dashboard
        }]
      }))
    } catch (error) {
      setIsLoading(false)
      axiosHandleError(error, 'An error occured while rejecting the new reschedule time\nPlease try again later')
    }

  }
  return (
    <SafeAreaView style={styles.mainView}>
      <Loader isLoading={isLoading} top={responsiveHeight(40)} />
      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{
          _id: user?._id,
          name: `${user?.firstName}`,
          avatar: user?.avatar,
        }}
        renderComposer={props => <InputToolBarComposer {...props} />}
        renderInputToolbar={InputToolBar}
        renderSystemMessage={props => <SystemMessage {...props} onRejectPress={onRejectPress} isLoading={isLoading} onAcceptPress={onAcceptPress} showButtons={showAcceptRejectButton} />}
        renderBubble={ChatBubble}
        alwaysShowSend
        renderSend={SendButton}
        scrollToBottom
        scrollToBottomComponent={ScrollToBottom}
        showAvatarForEveryMessage
        showUserAvatar
      />
    </SafeAreaView>
  )
}
export default ChatScreen

