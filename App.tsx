import {ScrollView, Text, View} from 'react-native';
import React, {Component} from 'react';
import LoginForm from './src/screens/auth/Login/LoginForm';
import Otp from './src/screens/auth/register/Otp';
import Adhaar from './src/screens/auth/register/Adhaar';
export class App extends Component {
  render() {
    return (
      <View>
        <ScrollView>
          {/* <Text>App</Text> */}
          {/* <LoginForm /> */}
          {/* <Otp/> */}
          <Adhaar/>
        </ScrollView>
      </View>
    );
  }
}

export default App;
