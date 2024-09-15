import {ScrollView, Text, View} from 'react-native';
import React, {Component} from 'react';
import LoginForm from './src/screens/auth/Login/LoginForm';
import LinearGradient from 'react-native-linear-gradient';

export class App extends Component {
  render() {
    return (
      <LinearGradient className="flex-1" colors={['#F7F5FA', '#FAF4FD', '#EFCDFF']}>
        <ScrollView>
          {/* <Text>App</Text> */}
          <LoginForm />
        </ScrollView>
      </LinearGradient>
    );
  }
}

export default App;
