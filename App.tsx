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
import Gender from './src/components/GenderSection/Gender';
import InputForm from './src/components/GenderSection/InputForm';
import KnowYouBetter from './src/screens/auth/register/KnowYouBetter';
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
            <Stack.Screen name="Login" component={LoginForm} />
            <Stack.Screen name="Otp" component={Otp} />
            <Stack.Screen name="Adhaar" component={Adhaar} />
            <Stack.Screen name="Signup" component={Signup} />
            <Stack.Screen name="BirthDate" component={BirthDatePage} />
            <Stack.Screen name="SetupInit" component={SetupInit} />
            <Stack.Screen name="Gender" component={Gender} />
            <Stack.Screen name="InputForm" component={InputForm} />
            <Stack.Screen name="SetupEducation" component={Education} />
            <Stack.Screen name="KnowYouBetter" component={KnowYouBetter} />
          </Stack.Navigator>
        </ScrollView>
      </LinearGradient>
    </NavigationContainer>
  );
};

export default App;
