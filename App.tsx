import {ScrollView, Text, View} from 'react-native';
import React, {Component} from 'react';
import LoginForm from './src/screens/auth/Login/LoginForm';
import Otp from './src/screens/auth/register/Otp';
import LinearGradient from 'react-native-linear-gradient';
import Adhaar from './src/screens/auth/register/Adhaar';
import Signup from './src/screens/auth/register/SignupForm'
export class App extends Component {
  render() {
    return (
      <LinearGradient className="flex-1" colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}>
        <ScrollView >
          {/* <Text>App</Text> */}
          {/* <LoginForm /> */}
          {/* <Otp/> */}
          {/* <Adhaar/> */}
          <Signup/>
        </ScrollView>
      </LinearGradient>
    );
  }
}

export default App;
