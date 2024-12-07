import React, {useState} from 'react';
import {
  View,
  TextInput,
  Button,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import GradientBackground from '../../../components/GradientBackground';
import callApi from '../../../util/api';
import {useNavigation} from '@react-navigation/native';

const SendOTP = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  console.log(email);
  const navigation = useNavigation();
  const handleSendOTP = async userEmail => {
    if (!email) {
      Alert.alert('Error', 'Please enter a valid email.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await callApi(
        '/auth/send-email-otp',
        {email: userEmail},
        'POST',
      );

      if (response.statusCode === 200) {
        setMessage(response.message || 'OTP has been sent to your email!');
        //navigation.navigate('ResetPassword', {email});
        setTimeout(() => {
          navigation.navigate('ResetPassword', {email});
        }, 1000);
      } else {
        Alert.alert(
          'Error',
          response.message || 'Failed to send OTP. Please try again.',
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Send OTP</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        placeholderTextColor="gray"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        className="text-defaultText"
      />
      <GradientBackground className="rounded-2xl m-3 mb-4">
        <TouchableOpacity
          className="m-2  p-2"
          onPress={() => handleSendOTP(email)}>
          <Text className="text-black text-center">Send Otp</Text>
        </TouchableOpacity>
      </GradientBackground>
      {message && <Text className="text-defaultText">{message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#6200EE',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  loader: {
    marginTop: 20,
  },
  message: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: 'green',
  },
});

export default SendOTP;
