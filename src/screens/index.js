// AUTH SCREENS
import ForgotPass from "./auth-screens/forgot-password";
import Login from "./auth-screens/login";
import VehicleDetailsScreen from "./auth-screens/registeration-screens/step-3-vehicle-details-screen";
import NamePasswordScreen from "./auth-screens/registeration-screens/step-1-name-password-screen";
import OtpScreen from "./auth-screens/registeration-screens/step-2-otp-screen";
import TermAndServiceScreen from "./auth-screens/registeration-screens/terms-and-condition-screen";
import GetSocialPhoneNumberOnly from "./auth-screens/registeration-screens/social-get-phone-only";


// APP SCREENS

import ChatScreen from "./chat-screen";
import EditPassword from "./edit-password";
import EditProfile from "./edit-profile";
import HomeScreen from "./home-screen";
import NotificationScreen from "./notification-screen";


// Breakdown Screens
import CreateBreakdownRequestScreen from "./breakdown-screens/create-request-screen";
import BreakdownNavigationScreen from './breakdown-screens/navigation-screen'
import BreakdownRateDriverScreen from './breakdown-screens/rate-driver-screen'

// My Bookings Screens
import MyBookings from './my-bookings'
import MyBookingRequestDetailScreen from "./my-bookings/request-detail-screen";

// My Vehicles Screen
import MyVehicles from "./my-vehicles";

// My Wallet Screens
import WalletScreen from "./my-wallet/wallet-screen";
import TransactionDetailScreen from "./my-wallet/transaction-detail-screen";

// Other Screens
import HelpScreen from "./other-screens/help-screen";
import ChatSupportScreen from "./other-screens/chat-support-screen";
import AdminChatScreen from "./other-screens/admin-chat-screen";
import PromoScreen from "./other-screens/promo-code-screen";
import EnterPromoCodeScreen from "./other-screens/enter-promo-code-screen";
import SettingScreen from "./other-screens/setting-screen";

// Relocation Screens
import RelocateNowGettingQuotesScreen from "./relocation-screens/getting-quotes-screen";
import InstantRelocationNavigation from "./relocation-screens/instant-relocation-navigation";
import RelocationLocationSelectScreen from "./relocation-screens/location-select-screen";
import JobPostedScreen from "./relocation-screens/relocate-later/job-posted-screen";
import RelocateScheduleNavigationScreen from './relocation-screens/relocate-later/navigation-screen'
import RelocateRideTimeSelectorScreen from "./relocation-screens/ride-time-selector-screen";
import RelocateVehicleSelector from "./relocation-screens/vehicle-selector-screen";
import RelocationQuestionaireSelectorScreen from './relocation-screens/vehicle-questionaire-selector-screen'
import EditRelocateLaterBooking from './my-bookings/edit-booking-screen'

// Welcome Screens
import Splash from "./splash-screen";
import WelcomeScreen from "./welcome-screen";



const Auth = {
    ForgotPass,
    Login,
    VehicleDetailsScreen,
    NamePasswordScreen,
    OtpScreen,
    TermAndServiceScreen,
    GetSocialPhoneNumberOnly,
}

const App = {
    ChatScreen,
    EditPassword,
    EditProfile,
    HomeScreen,
    NotificationScreen,

    CreateBreakdownRequestScreen,
    BreakdownNavigationScreen,
    BreakdownRateDriverScreen,

    MyBookings,
    MyBookingRequestDetailScreen,

    MyVehicles,

    WalletScreen,
    TransactionDetailScreen,

    HelpScreen,
    PromoScreen,
    EnterPromoCodeScreen,
    SettingScreen,
    ChatSupportScreen,
    AdminChatScreen,

    RelocateNowGettingQuotesScreen,
    InstantRelocationNavigation,
    RelocationLocationSelectScreen,
    JobPostedScreen,
    RelocateScheduleNavigationScreen,
    RelocateRideTimeSelectorScreen,
    RelocateVehicleSelector,
    RelocationQuestionaireSelectorScreen,
    EditRelocateLaterBooking,

    Splash,
    WelcomeScreen,
}

export {
    App,
    Auth,
}