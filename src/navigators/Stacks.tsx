import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Import your components
import SplashScreen from '../screens/auth/SplashScreen';
import LoginForm from '../screens/auth/Login/LoginForm';
import Signup from '../screens/auth/register/SignupForm';
import Otp from '../screens/auth/register/Otp';
import Adhaar from '../screens/auth/register/Adhaar';
import SetupInit from '../screens/auth/register/SetupInit';
import Education from '../screens/auth/register/Education';
import KnowYouBetter from '../screens/auth/register/KnowYouBetter';
import YourBestShots from '../screens/auth/register/YourBestShots';
import InputForm from '../screens/auth/register/Preferences';
import MultipleInterests from '../screens/auth/register/MultipleInterests';
import PromptAndAnswers from '../screens/auth/register/PromptAndAnswers';
import MatchPage from '../screens/Main/MatchPage/MatchPage';
import ChatsPage from '../screens/Main/ChatsPage/ChatsPage';
import DirectMessagePage from '../screens/Main/DirectMessagePage/DirectMessagePage';
import MainFilter from '../components/Filter/MainFilter';
import NotificationsPage from '../screens/Main/NotificationsPage/NotificationsPage';
import Settings from '../screens/Settings/Main';
import Cookies from '../screens/Settings/Cookies';
import PrivacyPolicy from '../screens/Settings/PrivacyPolicy';
import TermsAndConditions from '../screens/Settings/TermsAndConditions';
import PersonalProfile from '../screens/ProfileSection/PersonalProfile';
import EditProfile from '../screens/ProfileSection/EditProfile';
import PhotoGallery from '../components/ProfileSection/PhotoGallery';
import OtherProfile from '../screens/ProfileSection/OtherProfile';

const AuthStack = createStackNavigator();
const MainStack = createStackNavigator();

export const AuthStackScreen = () => (
  <AuthStack.Navigator screenOptions={{headerShown: false}}>
    <AuthStack.Screen name="Login" component={LoginForm} />
    <AuthStack.Screen name="Signup" component={Signup} />
    <AuthStack.Screen name="Otp" component={Otp} />
    <AuthStack.Screen name="Adhaar" component={Adhaar} />
    <AuthStack.Screen name="SetupInit" component={SetupInit} />
    <AuthStack.Screen name="Preferences" component={InputForm} />
    <AuthStack.Screen name="SetupEducation" component={Education} />
    <AuthStack.Screen name="KnowYouBetter" component={KnowYouBetter} />
    <AuthStack.Screen name="YourBestShots" component={YourBestShots} />
    <AuthStack.Screen name="MultipleInterests" component={MultipleInterests} />
    <AuthStack.Screen name="PromptAndAnswers" component={PromptAndAnswers} />
  </AuthStack.Navigator>
);

export const MainStackScreen = () => (
<<<<<<< HEAD
  <MainStack.Navigator screenOptions={{headerShown: false}}>
    <MainStack.Screen name="HomeMatchPage" component={MatchPage} />
    <MainStack.Screen name="ChatsPage" component={ChatsPage} />
    <MainStack.Screen name="DirectMessagePage" component={DirectMessagePage} />
    <MainStack.Screen name="MainFilter" component={MainFilter} />
    <MainStack.Screen name="NotificationsPage" component={NotificationsPage} />
    <MainStack.Screen name="Settings" component={Settings} />
    <MainStack.Screen name="Cookies" component={Cookies} />
    <MainStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
    <MainStack.Screen
      name="TermsAndConditions"
      component={TermsAndConditions}
    />
    <MainStack.Screen name="PersonalProfile" component={PersonalProfile} />
    <MainStack.Screen name="EditProfile" component={EditProfile} />
    <MainStack.Screen name="PhotoGallery" component={PhotoGallery} />
    <MainStack.Screen name="OtherProfile" component={OtherProfile} />
  </MainStack.Navigator>
=======
    <MainStack.Navigator screenOptions={{ headerShown: false }} >
        <MainStack.Screen name="HomeMatchPage" component={MatchPage} />
        <MainStack.Screen name="ChatsPage" component={ChatsPage} />
        <MainStack.Screen name="DirectMessagePage" component={DirectMessagePage} />
        <MainStack.Screen name="Filter" component={Main} />
        <MainStack.Screen name="NotificationsPage" component={NotificationsPage} />
        <MainStack.Screen name="Settings" component={Settings} />
        <MainStack.Screen name="Cookies" component={Cookies} />
        <MainStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
        <MainStack.Screen name="TermsAndConditions" component={TermsAndConditions} />
        <MainStack.Screen name="PersonalProfile" component={PersonalProfile} />
        <MainStack.Screen name="EditProfile" component={EditProfile} />
        <MainStack.Screen name="PhotoGallery" component={PhotoGallery} />
        <MainStack.Screen name="OtherProfile" component={OtherProfile} />
    </MainStack.Navigator>
>>>>>>> 0f3d552ee9b011bcff6ba3d839357d8ad3cdcfe8
);
