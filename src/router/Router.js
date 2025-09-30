import * as React from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createDrawerNavigator } from "@react-navigation/drawer"
import { GoogleSignin } from "@react-native-google-signin/google-signin"
import { Auth, App } from '../screens/index'
import ProfileEditTopTabNavigation from "./profile-edit-top-tab"
import { AppColor } from "../constants/Colors"
import fonts from "../constants/fonts"
import DrawerComponent from "../components/drawer-component"
import ChatHeader from "../components/chat-header"
import { RFValue } from "react-native-responsive-fontsize"
import RouteNames from "../constants/route-names"

const MainStack = createNativeStackNavigator()
const DrawerStack = createDrawerNavigator()
const fadeAnimationOption = {
	headerShown: false,
	animation: 'fade'
}
const defaultAnimationOption = {
	headerShown: false,
	animation: 'default'
}
const tAndCHeader = {
	headerShown: true,
	title: "Terms of Services",
	animation: "fade",
	headerTitleStyle: {
		color: "#fff",
		fontFamily: fonts.medium,
		fontSize: RFValue(18),
	},
	headerTintColor: "#fff",
	headerStyle: {
		backgroundColor: AppColor.defaultBackground,
	}
}
const chatHeaderOptions = {
	headerShown: true,
	animation: "fade",
	header: (props) => <ChatHeader {...props} />,
}
const adminChatHeaderOptions = {
	headerShown: true,
	animation: "fade",
	header: (props) => <ChatHeader {...props} overRideBackButton={() => { props.navigation.goBack(); props.navigation.goBack() }}
	/>,
}
const drawerScreenOptions = {
	headerShown: false,
	drawerStyle: { width: '80%' },
	swipeEdgeWidth: 0,
}
const Routes = () => {
	React.useEffect(() => {
		GoogleSignin.configure({
			webClientId:
				"758443170170-g5vn61rbe9ori51rp8kr5serfkm897pq.apps.googleusercontent.com",
		})
	}, [])
	return (
		<MainStack.Navigator initialRouteName={RouteNames.splashScreen}>
			{/* Welcome And Splash Screens */}
			<MainStack.Screen options={fadeAnimationOption} name={RouteNames.splashScreen} component={App.Splash} />
			<MainStack.Screen options={fadeAnimationOption} name={RouteNames.welcomeScreen} component={App.WelcomeScreen} />
			{/* Login Screens */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.login} component={Auth.Login} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.forgotPassword} component={Auth.ForgotPass} />
			{/* Register Screens */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.registerationStep1Screen} component={Auth.NamePasswordScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.registerationStep2Screen} component={Auth.OtpScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.registerationStep3Screen} component={Auth.VehicleDetailsScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.getOtpOnlySocialLogin} component={Auth.GetSocialPhoneNumberOnly} />
			{/* App Main/Drawer Screens */}
			<MainStack.Screen options={fadeAnimationOption} name={RouteNames.dashboard} component={App.HomeScreen} />
			<MainStack.Screen options={fadeAnimationOption} name={RouteNames.myBookings} component={App.MyBookings} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.editProfileScreen} component={App.EditProfile} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.helpScreen} component={App.HelpScreen} />
			<MainStack.Screen options={tAndCHeader} name={RouteNames.termsAndServiceScreen} component={Auth.TermAndServiceScreen} />
			{/* Relocation Request Create Request */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocationVehicleSelectorScreen} component={App.RelocateVehicleSelector} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocationQuestionaireSelectorScreen} component={App.RelocationQuestionaireSelectorScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocationLocationSelectorScreen} component={App.RelocationLocationSelectScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocationTimeSelectorScreen} component={App.RelocateRideTimeSelectorScreen} />
			{/* Relocate Later */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocateLaterRequestDetailScreen} component={App.MyBookingRequestDetailScreen} />
			<MainStack.Screen options={fadeAnimationOption} name={RouteNames.relocateLaterNavigationScreen} component={App.RelocateScheduleNavigationScreen} />
			<MainStack.Screen options={fadeAnimationOption} name={RouteNames.relocateLaterEditScreen} component={App.EditRelocateLaterBooking} />
			{/* Relocate Now */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocationGetQuotesScreen} component={App.RelocateNowGettingQuotesScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocateNowNavigationScreen} component={App.InstantRelocationNavigation} />
			{/* Breakdown */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.breakdownCreateRequestScreen} component={App.CreateBreakdownRequestScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.breakdownNavigationScreen} component={App.BreakdownNavigationScreen} />
			{/* Transactions */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.myTransactions} component={App.WalletScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.transactionDetailScreen} component={App.TransactionDetailScreen} />
			{/* Vehicle Management */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.manageVehicles} component={App.MyVehicles} />
			{/* Others */}
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.relocateJobPostedScreen} component={App.JobPostedScreen} />
			<MainStack.Screen options={chatHeaderOptions} name={RouteNames.chatScreen} component={App.ChatScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.chatSupportScreen} component={App.ChatSupportScreen} />
			<MainStack.Screen options={adminChatHeaderOptions} name={RouteNames.adminChatScreen} component={App.AdminChatScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.rateDriverScreen} component={App.BreakdownRateDriverScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.notificationScreen} component={App.NotificationScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.promoCodeScreen} component={App.PromoScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.enterPromoCodeScreen} component={App.EnterPromoCodeScreen} />
			<MainStack.Screen options={defaultAnimationOption} name={RouteNames.settingScreen} component={App.SettingScreen} />
		</MainStack.Navigator>
	)
}

const DrawerStackScreens = () => {

	return (
		<NavigationContainer >
			<DrawerStack.Navigator initialRouteName={"Home"} screenOptions={drawerScreenOptions} useLegacyImplementation={true} drawerContent={(props) => <DrawerComponent {...props} />} >
				<DrawerStack.Screen name="Routes" screenOptions={{ headerShown: false }} >
					{(props) => <Routes {...props} />}
				</DrawerStack.Screen>
			</DrawerStack.Navigator>
		</NavigationContainer>
	)
}
export default DrawerStackScreens
