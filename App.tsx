import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import LoginForm from './src/screens/auth/Login/LoginForm';
import Otp from './src/screens/auth/register/Otp';
import Adhaar from './src/screens/auth/register/Adhaar';
import Signup from './src/screens/auth/register/SignupForm';
import SetupInit from './src/screens/auth/register/SetupInit';
import Education from './src/screens/auth/register/Education';
import BirthDatePage from './src/screens/BirthDatePage';
<<<<<<< HEAD
import Gender from './src/components/GenderSection/Gender';
import InputForm from './src/components/GenderSection/InputForm';
=======
>>>>>>> 2a9f1f887984d96e8b5fa89b23906d01c759445a
import KnowYouBetter from './src/screens/auth/register/KnowYouBetter';
import YourBestShots from './src/screens/auth/register/YourBestShots';
import Gender from './src/components/Gender';
const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <LinearGradient
        colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
        style={{flex: 1}}>
        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          className="text-defaultText">
          <Stack.Navigator
            initialRouteName="InputForm"
            screenOptions={{headerShown: false}}>
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="text-defaultText">
          <Stack.Navigator initialRouteName="BirthDatePage" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={LoginForm} />
            <Stack.Screen name="Otp" component={Otp} />
            <Stack.Screen name="Adhaar" component={Adhaar} />
            <Stack.Screen name="Signup" component={Signup} />
            <Stack.Screen name="BirthDate" component={BirthDatePage} />
            <Stack.Screen name="SetupInit" component={SetupInit} />
            <Stack.Screen name="SetupEducation" component={Education} />
            <Stack.Screen name="KnowYouBetter" component={KnowYouBetter} />
            <Stack.Screen name="YourBestShots" component={YourBestShots} />
            <Stack.Screen name="Gender" component={Gender}/>
            <Stack.Screen name="BirthDatePage" component={BirthDatePage} />

          </Stack.Navigator>
        </ScrollView>
      </LinearGradient>
    </NavigationContainer>
  );
};

export default App;
