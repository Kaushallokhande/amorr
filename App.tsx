import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import { getCurUser } from './src/util/getUser';
import InputForm from './src/screens/auth/register/Preferences';

import { AuthStackScreen, MainStackScreen } from './src/navigators/Stacks';
import SplashScreen from './src/screens/auth/SplashScreen';

const RootStack = createStackNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <LinearGradient
        colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}
        style={{ flex: 1 }}>
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          <RootStack.Screen name="SplashScreen" component={SplashScreen} />
          <RootStack.Screen name="AuthStack" component={AuthStackScreen} />
          <RootStack.Screen name="MainStack" component={MainStackScreen} />
          {/* <RootStack.Screen name="Preferences" component={InputForm} /> */}
        </RootStack.Navigator>
      </LinearGradient>
    </NavigationContainer>
  );
};

export default App;
