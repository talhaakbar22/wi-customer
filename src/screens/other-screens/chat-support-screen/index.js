// Libraries
import React, { useEffect, useState } from "react";
import { View, Text, Image, SafeAreaView, Dimensions, TouchableOpacity, FlatList, Alert, Keyboard } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { connect, useSelector } from 'react-redux';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import database from "@react-native-firebase/database";
import { Picker } from '@react-native-picker/picker';
import Modal from 'react-native-modal'
// Constants
import { AppColor } from "../../../constants/Colors";
import styles from './styles'
// Helpers
// Components
import { BASEURL, ENDPOINTS,Path_Firebase } from "../../../config/Config";
import Button from "../../../components/button-custom";
import Header from "../../../components/header-bar";
import HeaderTitle from '../../../components/header-title';
import Loader from "../../../components/loader";
import { TextInputNoIcon } from "../../../components/inputs-custom";
import RouteNames from "../../../constants/route-names";
import { Icon } from "react-native-elements";
import axios from "axios";
import moment from "moment";
import { returnShortId } from "../../../utils/helperFunctions";

const ChatSupportScreen = ({ navigation, route }) => {
  const { rideDetails } = route.params
  const { user, token } = useSelector(state => state.userReducer)
  const [details, setDetails] = useState(rideDetails == null ? '' : returnShortId(rideDetails?._id))
  const [title, setTitle] = useState('')
  const [problem, setProblem] = useState('')
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [ridesList, setRidesList] = useState([])
  const [pickerSelectedValue, setPickerSelectedValue] = useState({
    _id: null,
    dateTime: null,
    title: '',
    pickup: '',
    isKeyAtPickupLocation: undefined,
    pickupKeys: '',
    dropoff: '',
  });
  const onStartChatButtonPress = async () => {
    if (pickerSelectedValue?._id == null) {
      alert('No Winch selected')
    } else if (title == '' || problem == '') {
      alert('Enter a title and some detail of the issue')
    } else {
      setLoading(true)
      const id = database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats`).push({
        isRideIssue: true,
        details: details,
        title: title,
        problem: problem,
        rideId: pickerSelectedValue?._id,
        name: `${user?.firstName} ${user?.surName}`,
        role: user?.role,
        messages: {},
        issueCreatedBy: user?._id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        complainStatus: 'Open',
      })
      const messageid = database().ref(`${Path_Firebase == '' ? '' : Path_Firebase}/supportChats/` + id.key + '/messages').push({
        _id: 0,
        createdAt: new Date().toISOString(),
        text: `Ride ID: ${pickerSelectedValue?._id}\nName: ${user?.firstName} ${user?.surName}\nTitle: ${title}\nProblem Description: ${problem}`,
        user: {
          _id: user?._id,
          name: `${user?.firstName}`,
          avatar: user?.avatar,
          role: user?.role,
        }
      })
      setLoading(false)

      console.log(`${BASEURL}${ENDPOINTS.SEND_CHAT_SUPPORT_START_NOTIFICATION}/${id.key}/${user?.firstName}/admin`)
      try {
        await axios.get(`${BASEURL}${ENDPOINTS.SEND_CHAT_SUPPORT_START_NOTIFICATION}/${id.key}/${user?.firstName}/admin`, {})
      } catch (error) {
        console.log(error, 'error sending notif')
      }
      setTitle('')
      setProblem('')
      setPickerSelectedValue({
        _id: null,
        dateTime: null,
        title: '',
        pickup: '',
        isKeyAtPickupLocation: undefined,
        pickupKeys: '',
        dropoff: '',
      })
      Keyboard.dismiss()
      navigation.navigate(RouteNames.adminChatScreen, { adminChatId: id.key })
    }
    // if (rideDetails != null) {
    //   setLoading(true)
    //   const id = database().ref("/supportChats").push({
    //     isRideIssue: rideDetails == null ? false : true,
    //     details: details,
    //     title: title,
    //     problem: problem,
    //     rideId: rideDetails ? rideDetails?._id : null,
    //     messages: {},
    //     issueCreatedBy: user?._id,
    //     createdAt: new Date().toISOString(),
    //     updatedAt: new Date().toISOString(),
    //     complainStatus: 'Open',
    //   })
    //   database().ref("/supportChats/" + id.key + '/messages').push({
    //     _id: 0,
    //     createdAt: new Date().toISOString(),
    //     text: `Ride ID: ${rideDetails?._id}\nTitle: ${title}\nProblem Description: ${problem}`,
    //     user: {
    //       _id: 'admin',
    //       name: `${user?.firstName}`,
    //     }
    //   })
    //   setLoading(false)
    //   navigation.navigate(RouteNames.adminChatScreen, { adminChatId: id.key })
    // } else {
    //   if (pickerSelectedValue._id == null) {
    //     alert('You have not selected a Winch, please select a Winch first')
    //   } else {
    //     setLoading(true)
    //     const id = database().ref("/supportChats").push({
    //       isRideIssue: true,
    //       details: details,
    //       title: title,
    //       problem: problem,
    //       rideId: pickerSelectedValue?._id,
    //       messages: {},
    //       issueCreatedBy: user?._id,
    //       createdAt: new Date().toISOString(),
    //       updatedAt: new Date().toISOString(),
    //       complainStatus: 'Open',
    //     })
    //     database().ref("/supportChats/" + id.key + '/messages').push({
    //       _id: 0,
    //       createdAt: new Date().toISOString(),
    //       text: `Ride ID: ${pickerSelectedValue?._id}\nTitle: ${title}\nProblem Description: ${problem}`,
    //       user: {
    //         _id: 'admin',
    //         name: `${user?.firstName}`,
    //       }
    //     })
    //     setLoading(false)
    //     navigation.navigate(RouteNames.adminChatScreen, { adminChatId: id.key })
    //   }
    // }
  }
  const getDataFromApi = async () => {
    try {
      setLoading(true)
      const { data } = await axios.get(BASEURL + ENDPOINTS.CUSTIMER_GET_ALL_BOOKING_HISTORY, { headers: { Authorization: `Bearer ${token}` } })
      console.log(data)
      const list = []
      await Promise.all(data.data?.remainingBookings.map(item => {
        list.push({
          _id: returnShortId(item._id),
          dateTime: item.dropoffDate,
          pickup: item?.pickup?.address,
          isKeyAtPickupLocation: item?.isKeyAtPickupLocation,
          pickupKeys: item?.pickupKeys?.address,
          dropoff: item?.dropoff?.address,
          title: item?.isKeyAtPickupLocation == 'No' ? item?.pickup?.address + ' - ' + item?.pickupKeys?.address + ' - ' + item?.dropoff?.address : item?.pickup?.address + ' - ' + item?.dropoff?.address,
          dropoffDate: item?.dropoffDate ? item?.dropoffDate : item?.createdAt,
          createdAt: item?.createdAt,
        })
      }))
      await Promise.all(data.data.scheduled.map(item => {
        list.push({
          _id: returnShortId(item._id),
          dateTime: item.dropoffDate,
          pickup: item?.pickup?.address,
          isKeyAtPickupLocation: item?.isKeyAtPickupLocation,
          pickupKeys: item?.pickupKeys?.address,
          dropoff: item?.dropoff?.address,
          title: item?.isKeyAtPickupLocation == 'No' ? item?.pickup?.address + ' - ' + item?.pickupKeys?.address + ' - ' + item?.dropoff?.address : item?.pickup?.address + ' - ' + item?.dropoff?.address,
          dropoffDate: item?.dropoffDate ? item?.dropoffDate : item?.createdAt,
          createdAt: item?.createdAt,
        })
      }))
      await Promise.all(data.data.pending.map(item => {
        list.push({
          _id: returnShortId(item._id),
          dateTime: item.dropoffDate,
          pickup: item?.pickup?.address,
          isKeyAtPickupLocation: item?.isKeyAtPickupLocation,
          pickupKeys: item?.pickupKeys?.address,
          dropoff: item?.dropoff?.address,
          title: item?.isKeyAtPickupLocation == 'No' ? item?.pickup?.address + ' - ' + item?.pickupKeys?.address + ' - ' + item?.dropoff?.address : item?.pickup?.address + ' - ' + item?.dropoff?.address,
          dropoffDate: item?.dropoffDate ? item?.dropoffDate : item?.createdAt,
          createdAt: item?.createdAt,
        })
      }))
      await Promise.all(data.data.completed.map(item => {
        list.push({
          _id: returnShortId(item._id),
          dateTime: item.dropoffDate,
          pickup: item?.pickup?.address,
          isKeyAtPickupLocation: item?.isKeyAtPickupLocation,
          pickupKeys: item?.pickupKeys?.address,
          dropoff: item?.dropoff?.address,
          title: item?.isKeyAtPickupLocation == 'No' ? item?.pickup?.address + ' - ' + item?.pickupKeys?.address + ' - ' + item?.dropoff?.address : item?.pickup?.address + ' - ' + item?.dropoff?.address,
          dropoffDate: item?.dropoffDate ? item?.dropoffDate : item?.createdAt,
          createdAt: item?.createdAt,
        })
      }))
      await Promise.all(data.data.cancelled.map(item => {
        list.push({
          _id: returnShortId(item._id),
          dateTime: item.dropoffDate,
          pickup: item?.pickup?.address,
          isKeyAtPickupLocation: item?.isKeyAtPickupLocation,
          pickupKeys: item?.pickupKeys?.address,
          dropoff: item?.dropoff?.address,
          title: item?.isKeyAtPickupLocation == 'No' ? item?.pickup?.address + ' - ' + item?.pickupKeys?.address + ' - ' + item?.dropoff?.address : item?.pickup?.address + ' - ' + item?.dropoff?.address,
          dropoffDate: item?.dropoffDate ? item?.dropoffDate : item?.createdAt,
          createdAt: item?.createdAt,
        })
      }))
      setRidesList(list)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      alert('An error occured while getting your Winch details, please try again later.')
    }
  }
  useEffect(() => {
    // if (rideDetails == null)
    Keyboard.dismiss()
    getDataFromApi()
  }, [])
  return (
    <SafeAreaView style={styles.mainContainer}>
      <HeaderTitle
        onPress={() => navigation.goBack()}
        title="Chat Support"
      />
      <Loader isLoading={loading} top={responsiveHeight(40)} />
      <KeyboardAwareScrollView contentContainerStyle={styles.scrollViewContainer} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="always" >
        <View style={styles.headerContainer} >
          <Header />
        </View>
        <View style={styles.androidMargin}>
          <Text style={styles.headerText}></Text>
          {
            false ? (
              <TextInputNoIcon
                placeholder="Ride Details"
                value={details}
                onChangeText={setDetails}
                editable={false}
              />
            ) : (
              <TouchableOpacity disabled={ridesList.length > 0 ? false : true} style={styles.pickerContainer} onPress={() => setShowModal(true)} >
                <Modal isVisible={showModal} onBackButtonPress={() => setShowModal(false)} >
                  <View style={styles.flatlistContainer} >
                    <FlatList
                      data={ridesList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))}
                      renderItem={({ item }) => {
                        return (
                          <TouchableOpacity style={styles.itemContainer} onPress={() => { setPickerSelectedValue(item); setShowModal(false); }} >
                            <View style={styles.outerContainer} >
                              <View style={styles.detailContainer}>
                                <Text style={styles.rideIdText} numberOfLines={2} >
                                  Pickup:
                                </Text>
                                <Text style={styles.DetailsText} numberOfLines={2}  >
                                  {item.pickup}
                                </Text>
                                {
                                  item?.isKeyAtPickupLocation == 'No' && (
                                    <>
                                      <Text style={styles.rideIdText} numberOfLines={2} >Key Pickup: </Text>
                                      <Text style={styles.DetailsText} numberOfLines={2}  >
                                        {item.title}
                                      </Text>
                                    </>
                                  )
                                }
                                <Text style={styles.rideIdText} numberOfLines={2} >Dropoff: </Text>
                                <Text style={styles.DetailsText} numberOfLines={2}  >
                                  {item.dropoff}
                                </Text>
                              </View>
                            </View>
                            <Text style={styles.timeText}>
                              {moment(item?.createdAt).fromNow()}
                            </Text>
                          </TouchableOpacity>
                        )
                      }}
                    />
                  </View>
                </Modal>
                <View>
                  {/* <TextInputNoIcon
                    placeholder="Select Ride"
                    value={details}
                    onChangeText={setDetails}
                    editable={false}
                  /> */}
                  <Text style={styles.valueText} numberOfLines={2} >
                    {pickerSelectedValue.title == '' ? 'Select Ride' : pickerSelectedValue.title}
                  </Text>
                </View>
                <View style={styles.iconContainer}>
                  <Icon name='chevron-down' type='entypo' color={'grey'} size={responsiveFontSize(2.5)} />
                </View>
              </TouchableOpacity>
            )
          }

          <TextInputNoIcon
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
            editable={!loading}
          />
          <TextInputNoIcon
            placeholder="Describe the problem"
            value={problem}
            onChangeText={setProblem}
            multiline={true}
            style={styles.problemInputText}
            editable={!loading}
          />
          <Button
            backgroundColor={AppColor.defaultBackground}
            borderColor={AppColor.defaultBackground}
            height={responsiveHeight(6)}
            borderRadius={20}
            justifyContent="center"
            alignSelf={"center"}
            onPress={onStartChatButtonPress}
            borderWidth={1}
            marginTop={responsiveHeight(2)}
            marginBottom={responsiveHeight(2)}
            text="Start Chat"
            textColor={AppColor.white}
            fontSize={RFValue(14)}
            width={responsiveWidth(90)}
            disabled={loading}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  )
}
export default ChatSupportScreen
