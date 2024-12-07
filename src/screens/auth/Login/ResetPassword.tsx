import React, {useState} from 'react';
import {View, TextInput, Button, Text, StyleSheet, Alert} from 'react-native';
import callApi from '../../../util/api';
import GradientBackground from '../../../components/GradientBackground';
import {TouchableOpacity} from 'react-native-gesture-handler';


const ResetPassword = ({navigation,route}) => {
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const email = route.params?.email;

  const handleResetPassword = async () => {
    if (!email || !otp || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    try {
      console.log(email, otp, newPassword);
      const response = await callApi(
        '/auth/forget-password',
        {
          email: email,
          otp: otp,
          newPassword: newPassword,
        },
        'POST',
      );
      if (response.statusCode === 200) {
        setMessage(response.message || 'Password successfully reset!');
        setTimeout(() => {
          navigation.replace('AuthStack');
        }, 1000);
      } else {
        Alert.alert('Error', response.message || 'Failed to reset password.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>

      <TextInput
        style={styles.input}
        placeholder="Create new password"
        placeholderTextColor="gray"
        value={newPassword}
        onChangeText={setNewPassword}
        className="text-defaultText"
        secureTextEntry
      />

      <TextInput
        style={styles.input}
        placeholder="Re-enter new password"
        placeholderTextColor="gray"
        value={confirmPassword}
        className="text-defaultText"
        onChangeText={setConfirmPassword}
        secureTextEntry
      />
      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        placeholderTextColor="gray"
        value={otp}
        onChangeText={setOtp}
        className="text-defaultText"
        keyboardType="numeric"
      />

      <GradientBackground className="rounded-2xl m-3 mb-4">
        <TouchableOpacity
          className="m-2  p-2"
          onPress={() => handleResetPassword()}>
          <Text className="text-white text-center">Reset Your password</Text>
        </TouchableOpacity>
      </GradientBackground>

      {message ? <Text style={styles.message}>{message}</Text> : null}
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
  message: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: 'green',
  },
});

export default ResetPassword;
