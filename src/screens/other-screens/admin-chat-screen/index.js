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
import { BASEURL, ENDPOINTS, Path_Firebase } from "../../../config/Config";
import styles from './styles'
// Helpers
import { axiosHandleError } from "../../../utils/helperFunctions";
// Components
import Loader from "../../../components/loader";
import ChatBubble from "../../../components/gifted-chat-components/chat-bubble";
import InputToolBarComposer from "../../../components/gifted-chat-components/composer";
import InputToolBar from "../../../components/gifted-chat-components/input-toolbar";
import ScrollToBottom from "../../../components/gifted-chat-components/scroll-to-bottom";
import SendButton from "../../../components/gifted-chat-components/send-button";
import SystemMessage from "../../../components/gifted-chat-components/system-message";
import RouteNames from "../../../constants/route-names";

const AdminChatScreen = ({ navigation, route, }) => {
  const { adminChatId, } = route.params;
  const { user, } = useSelector(state => state.userReducer)
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [done, setIsDone] = useState(false)
  const setMessagesAsRead = () => {
    setIsDone(true)
    database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + adminChatId + '/messages/').orderByChild('user/_id').equalTo('admin').on('value', async (snapshot) => {
      if (snapshot.hasChildren()) {
        const promises = []
        snapshot.forEach(child => {
          const str = child.ref.toString()
          const n = str.lastIndexOf('/')
          if (child.val().user._id == 'admin') {
            database()
              .ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + adminChatId + '/messages/' + str.substring(n + 1))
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

  }
  const onSend = async (messages = []) => {
    console.log(messages[0], 'messages[0]')
    const message = { ...messages[0], createdAt: new Date().toISOString(), isRead: false }
    const id = database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + adminChatId + '/messages/').push(message)
    console.log(id, '   ', id?.key, 'user id', user?._id)
    database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + adminChatId).update({
      updatedAt: new Date().toISOString()
    })
    try {
      await axios.get(`${BASEURL}${ENDPOINTS.SEND_CHAT_SUPPORT_NOTIFICATION}/${adminChatId}/${user?.firstName}/admin`, {})
    } catch (error) {
      console.log(error, 'error sending notif')
    }
  }
  const appendMessageToGiftedChat = useCallback((messages = []) => {
    setMessages((previousMessages) => GiftedChat.append(previousMessages, messages, true))
  }, [])
  useEffect(() => {
    if (!done) {
      setMessagesAsRead()
    }
    database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + adminChatId + '/messages/').on('child_added', snapshot => appendMessageToGiftedChat(snapshot.val()))
    return () => {
      database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + adminChatId + '/messages/').off('child_added')
    }
  }, [])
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
        renderBubble={ChatBubble}
        alwaysShowSend
        renderSend={SendButton}
        scrollToBottom
        scrollToBottomComponent={ScrollToBottom}
        showAvatarForEveryMessage
        showUserAvatar={false}
        renderAvatar={null}
      />
    </SafeAreaView>
  )
}
export default AdminChatScreen

