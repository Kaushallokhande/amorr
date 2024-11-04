// import React from 'react';
// import {
//   NavigationContainer,
//   useNavigationState,
// } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { ScrollView, Text, View } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// // Import your Navbar
// import Navbar from './src/components/Navbar';

// // Auth components
// import LoginForm from './src/screens/auth/Login/LoginForm';
// import Otp from './src/screens/auth/register/Otp';
// import Adhaar from './src/screens/auth/register/Adhaar';
// import Signup from './src/screens/auth/register/SignupForm';
// import SetupInit from './src/screens/auth/register/SetupInit';
// import Education from './src/screens/auth/register/Education';
// import BirthDatePage from './src/screens/BirthDatePage';
// import KnowYouBetter from './src/screens/auth/register/KnowYouBetter';
// import YourBestShots from './src/screens/auth/register/YourBestShots';
// import Gender from './src/components/Preferences/Gender';
// import InputForm from './src/screens/auth/register/Preferences';
// import RelationshipChoice from './src/components/Preferences/RelationShipPreference';
// import MultipleInterests from './src/screens/auth/register/MultipleInterests';
// import PromptAndAnswers from './src/screens/auth/register/PromptAndAnswers';
// import PhotoGallery from './src/components/ProfileSection/PhotoGallery';
// import OtherProfile from './src/screens/ProfileSection/OtherProfile';
// // Main components
// import MatchPage from './src/screens/Main/MatchPage/MatchPage';
// import CoverImage from './src/components/ProfileSection/CoverImage';
// import ProfileDescription from './src/components/ProfileSection/ProfileDescription';
// import PersonalProfile from './src/screens/ProfileSection/PersonalProfile';
// import EditPreferences from './src/components/ProfileSection/EditPreferences';
// import EditProfile from './src/screens/ProfileSection/EditProfile';
// import DirectMessagePage from './src/screens/Main/DirectMessagePage/DirectMessagePage';
// import Main from './src/components/Filter/Main';
// import Cookies from './src/screens/Settings/Cookies';
// import PrivacyPolicy from './src/screens/Settings/PrivacyPolicy';
// import TermsAndConditions from './src/screens/Settings/TermsAndConditions';
// import ChatsPage from './src/screens/Main/ChatsPage/ChatsPage';
// import NotificationsPage from './src/screens/Main/NotificationsPage/NotificationsPage';
// import Settings from './src/screens/Settings/Main';
// import SplashScreen from './src/screens/auth/SplashScreen';

// const Stack = createStackNavigator();

// const App = () => {

//   return (
//     <NavigationContainer>
//       <LinearGradient
//         colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
//         style={{ flex: 1 }}>
//         <ScrollView
//           contentContainerStyle={{ flexGrow: 1 }}
//           className="text-defaultText">
//           <Stack.Navigator
//             initialRouteName="SplashScreen"
//             screenOptions={{ headerShown: false }}>
//             {/* Auth Flow */}
//             <Stack.Screen name='SplashScreen' component={SplashScreen} />
//             <Stack.Screen name="Signup" component={Signup} />
//             <Stack.Screen name="Login" component={LoginForm} />
//             <Stack.Screen name="Otp" component={Otp} />
//             <Stack.Screen name="Adhaar" component={Adhaar} />
//             <Stack.Screen name="SetupInit" component={SetupInit} />
//             {/* <Stack.Screen name="BirthDate" component={BirthDatePage} /> */}
//             <Stack.Screen name="Preferences" component={InputForm} />
//             {/* <Stack.Screen name="RelationShipPreferences" component={RelationshipChoice} /> */}
//             <Stack.Screen name="SetupEducation" component={Education} />
//             <Stack.Screen name="KnowYouBetter" component={KnowYouBetter} />
//             <Stack.Screen name="YourBestShots" component={YourBestShots} />
//             <Stack.Screen name="OtherProfile" component={OtherProfile} />

//             {/* Settings */}
//             <Stack.Screen name="Cookies" component={Cookies} />
//             <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
//             <Stack.Screen
//               name="TermsAndConditions"
//               component={TermsAndConditions}
//             />
//             <Stack.Screen name="Settings" component={Settings} />
//             <Stack.Screen
//               name="MultipleInterests"
//               component={MultipleInterests}
//             />
//             <Stack.Screen
//               name="PromptAndAnswers"
//               component={PromptAndAnswers}
//             />
//             <Stack.Screen name="PhotoGallery" component={PhotoGallery} />
//             <Stack.Screen name="PersonalProfile" component={PersonalProfile} />

//             {/* Match and Profile Flow */}
//             <Stack.Screen name="HomeMatchPage" component={MatchPage} />
//             <Stack.Screen name="ChatsPage" component={ChatsPage} />
//             <Stack.Screen
//               name="DirectMessagePage"
//               component={DirectMessagePage}
//             />
//             <Stack.Screen name="Filter" component={Main} />
//             <Stack.Screen
//               name="ProfileDescription"
//               component={ProfileDescription}
//             />
//             <Stack.Screen name="EditProfile" component={EditProfile} />
//             <Stack.Screen
//               name="NotificationsPage"
//               component={NotificationsPage}
//             />

//           </Stack.Navigator>
//         </ScrollView>
//       </LinearGradient>
//     </NavigationContainer>
//   );
// };

// // const MatchFlow = () => {
// //   const MatchStack = createStackNavigator();

// //   return (
// //     <ScrollView className="flex-1">
// //       <Navbar />
// //       <MatchStack.Navigator initialRouteName="MatchPage" screenOptions={{ headerShown: false }}>
// //         <MatchStack.Screen name="MatchPage" component={MatchPage} />
// //       </MatchStack.Navigator>
// //     </ScrollView>
// //   );
// // };

// export default App;



import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import { getCurUser } from './src/util/getUser';

// Import your stack screens
import { AuthStackScreen, MainStackScreen } from './src/navigators/Stacks';
import SplashScreen from './src/screens/auth/SplashScreen';

// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(null);

//   useEffect(() => {
//     const checkLoginStatus = async () => {
//       const user = await getCurUser();
//       setIsLoggedIn(!!user);
//     };

//     checkLoginStatus();
//   }, []);

//   if (isLoggedIn === null) {
//     return null; // Or a loading spinner
//   }

//   return (
//     <NavigationContainer>
//       <LinearGradient
//         colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
//         style={{ flex: 1 }}>
//         {isLoggedIn ? <MainStackScreen /> : <AuthStackScreen />}
//       </LinearGradient>
//     </NavigationContainer>
//   );
// };
const RootStack = createStackNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <LinearGradient
        colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
        style={{ flex: 1 }}>
        <RootStack.Navigator screenOptions={{ headerShown: false }} initialRouteName="AuthStack">
          <RootStack.Screen name="SplashScreen" component={SplashScreen} />
          <RootStack.Screen name="AuthStack" component={AuthStackScreen} />
          <RootStack.Screen name="MainStack" component={MainStackScreen} />
        </RootStack.Navigator>
      </LinearGradient>
    </NavigationContainer>
  );
};

export default App;
