// import React from 'react';
// import { NavigationContainer, useRoute } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { ScrollView } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// import Navbar from './src/components/Navbar';

// // Auth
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
// // Main
// import MatchPage from './src/screens/Main/MatchPage/MatchPage';

// const Stack = createStackNavigator();

// const App = () => {
//   const route = useRoute();

//   const routesWithNavbar = ['HomeMatchPage'];

//   const shouldShowNavbar = routesWithNavbar.includes(route.name);

//   return (
//     <NavigationContainer>
//       <LinearGradient
//         colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
//         style={{ flex: 1 }}
//       >
//         <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="text-defaultText">
//           {/* conditional render karhe navbar ko kuch kuch screens ke liye */}
//           {shouldShowNavbar && <Navbar />}

//           <Stack.Navigator initialRouteName="HomeMatchPage" screenOptions={{ headerShown: false }}>
//             {/* Auth Flow */}
//             <Stack.Screen name="Login" component={LoginForm} />
//             <Stack.Screen name="Otp" component={Otp} />
//             <Stack.Screen name="Adhaar" component={Adhaar} />
//             <Stack.Screen name="Signup" component={Signup} />
//             <Stack.Screen name="BirthDate" component={BirthDatePage} />
//             <Stack.Screen name="SetupInit" component={SetupInit} />
//             <Stack.Screen name="SetupEducation" component={Education} />
//             <Stack.Screen name="Gender" component={InputForm} />
//             <Stack.Screen name="BirthDatePage" component={BirthDatePage} />
//             <Stack.Screen name="RelationShipPreferences" component={RelationshipChoice}/>
//             <Stack.Screen name="KnowYouBetter" component={KnowYouBetter} />
//             <Stack.Screen name="YourBestShots" component={YourBestShots} />
//             <Stack.Screen name="MultipleInterests" component={MultipleInterests} />
//             <Stack.Screen name="PromptAndAnswers" component={PromptAndAnswers} />

//             {/* Match and Profile Flow */}
//             <Stack.Screen name="HomeMatchPage" component={MatchPage} />
//           </Stack.Navigator>

//         </ScrollView>
//       </LinearGradient>
//     </NavigationContainer>
//   );
// };

// export default App;



// import React from 'react';
// import { NavigationContainer, useNavigationState } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { ScrollView } from 'react-native';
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

// // Main components
// import MatchPage from './src/screens/Main/MatchPage/MatchPage';

// const Stack = createStackNavigator();

// const App = () => {
//   const routesWithNavbar = ['HomeMatchPage'];

//   // To track the route name, use useNavigationState
//   const navigationState = useNavigationState(state => state);

//   // Check the current route name
//   const currentRouteName = navigationState?.routes[navigationState?.index]?.name;

//   // Conditionally show the Navbar
//   const shouldShowNavbar = routesWithNavbar.includes(currentRouteName);

//   return (
//     <NavigationContainer>
//       <LinearGradient
//         colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
//         style={{ flex: 1 }}
//       >
//         <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="text-defaultText">

//           {/* Conditionally render the Navbar */}
//           {shouldShowNavbar && <Navbar />}

//           <Stack.Navigator initialRouteName="HomeMatchPage" screenOptions={{ headerShown: false }}>
//             {/* Auth Flow */}
//             <Stack.Screen name="Login" component={LoginForm} />
//             <Stack.Screen name="Otp" component={Otp} />
//             <Stack.Screen name="Adhaar" component={Adhaar} />
//             <Stack.Screen name="Signup" component={Signup} />
//             <Stack.Screen name="BirthDate" component={BirthDatePage} />
//             <Stack.Screen name="SetupInit" component={SetupInit} />
//             <Stack.Screen name="SetupEducation" component={Education} />
//             <Stack.Screen name="Gender" component={InputForm} />
//             <Stack.Screen name="BirthDatePage" component={BirthDatePage} />
//             <Stack.Screen name="RelationShipPreferences" component={RelationshipChoice} />
//             <Stack.Screen name="KnowYouBetter" component={KnowYouBetter} />
//             <Stack.Screen name="YourBestShots" component={YourBestShots} />
//             <Stack.Screen name="MultipleInterests" component={MultipleInterests} />
//             <Stack.Screen name="PromptAndAnswers" component={PromptAndAnswers} />

//             {/* Match and Profile Flow */}
//             <Stack.Screen name="HomeMatchPage" component={MatchPage} />
//           </Stack.Navigator>
//         </ScrollView>
//       </LinearGradient>
//     </NavigationContainer>
//   );
// };

// export default App;



import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ScrollView, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Import your Navbar
import Navbar from './src/components/Navbar';

// Auth components
import LoginForm from './src/screens/auth/Login/LoginForm';
import Otp from './src/screens/auth/register/Otp';
import Adhaar from './src/screens/auth/register/Adhaar';
import Signup from './src/screens/auth/register/SignupForm';
import SetupInit from './src/screens/auth/register/SetupInit';
import Education from './src/screens/auth/register/Education';
import BirthDatePage from './src/screens/BirthDatePage';
import KnowYouBetter from './src/screens/auth/register/KnowYouBetter';
import YourBestShots from './src/screens/auth/register/YourBestShots';
import Gender from './src/components/Preferences/Gender';
import InputForm from './src/screens/auth/register/Preferences';
import RelationshipChoice from './src/components/Preferences/RelationShipPreference';
import MultipleInterests from './src/screens/auth/register/MultipleInterests';
import PromptAndAnswers from './src/screens/auth/register/PromptAndAnswers';
import PhotoGallery from './src/components/ProfileSection/PhotoGallery';

// Main components
import MatchPage from './src/screens/Main/MatchPage/MatchPage';
import CoverImage from './src/components/ProfileSection/CoverImage';
import ProfileDescription from './src/components/ProfileSection/ProfileDescription';
import PersonalProfile from './src/screens/ProfileSection/PersonalProfile';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <LinearGradient
        colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
        style={{ flex: 1 }}
      >

        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="text-defaultText">
          <Stack.Navigator initialRouteName="PersonalProfile" screenOptions={{ headerShown: false }}>
            {/* Auth Flow */}
            <Stack.Screen name="Login" component={LoginForm} />
            <Stack.Screen name="Otp" component={Otp} />
            <Stack.Screen name="Adhaar" component={Adhaar} />
            <Stack.Screen name="Signup" component={Signup} />
            <Stack.Screen name="BirthDate" component={BirthDatePage} />
            <Stack.Screen name="SetupInit" component={SetupInit} />
            <Stack.Screen name="SetupEducation" component={Education} />
            <Stack.Screen name="Gender" component={InputForm} />
            <Stack.Screen name="BirthDatePage" component={BirthDatePage} />
            <Stack.Screen name="RelationShipPreferences" component={RelationshipChoice} />
            <Stack.Screen name="KnowYouBetter" component={KnowYouBetter} />
            <Stack.Screen name="YourBestShots" component={YourBestShots} />
            <Stack.Screen name="MultipleInterests" component={MultipleInterests} />
            <Stack.Screen name="PromptAndAnswers" component={PromptAndAnswers} />
            <Stack.Screen name="PhotoGallery" component={PhotoGallery} />

            {/* Match and Profile Flow */}
            <Stack.Screen name="HomeMatchPage" component={MatchFlow} />
            <Stack.Screen name="CoverImage" component={CoverImage} />
            <Stack.Screen name="ProfileDescription" component={ProfileDescription}/>
            <Stack.Screen name="PersonalProfile" component={PersonalProfile}/>


          </Stack.Navigator>
        </ScrollView>
      </LinearGradient>
    </NavigationContainer>
  );
};

const MatchFlow = () => {
  const MatchStack = createStackNavigator();

  return (
    <ScrollView className="flex-1">
      <Navbar />
      <MatchStack.Navigator initialRouteName="MatchPage" screenOptions={{ headerShown: false }}>
        <MatchStack.Screen name="MatchPage" component={MatchPage} />
      </MatchStack.Navigator>
    </ScrollView>
  );
};

export default App;

