import {ScrollView, Text, View} from 'react-native';
import React, {Component} from 'react';
import LoginForm from './src/screens/auth/Login/LoginForm';

export class App extends Component {
  render() {
    return (
      <View>
        <ScrollView>
          {/* <Text>App</Text> */}
          <LoginForm />
        </ScrollView>
      </View>
    );
  }
}

export default App;
