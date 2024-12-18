import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import SignupHome from '../../../../assets/SignupHome.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SignupForm = ({navigation}: any) => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setErrors] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const validate = () => {
    let valid = true;
    const newErrors = {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    };

    if (!form.username.trim()) {
      (newErrors.username = 'Name is required'), (valid = false);
    } else if (!/^[A-Za-z\s]+$/.test(form.username)) {
      newErrors.username = 'Name can only contain letters and spaces';
      valid = false;
    }

    if (!form.email.trim()) {
      (newErrors.email = 'Email is required'), (valid = false);
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email format';
      valid = false;
    }

    if (!form.password.trim()) {
      (newErrors.password = 'Password is required'), (valid = false);
    } else if (form.password.length < 6) {
      newErrors.password = 'password must be atleast 6 characters';
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };
  const sendOtp = async (userEmail: any) => {
    try {
      console.log(userEmail);
      const response = await callApi(
        '/auth/send-email-otp',
        {email: userEmail, isforgotemail: false},
        'POST',
      );
      if (response.statusCode === 200) {
        console.log('OTP sent successfully');
      } else {
        Alert.alert('Error', response.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to send OTP. Please try again later.');
    }
  };

  // Function to handle the registration
  const handleRegister = async () => {
    if (!validate()) return;
    const {username, email, password, confirmPassword} = form;
    console.log('username:', username);
    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      console.log('Form incomplete');
      Alert.alert('Error', 'All fields are required!');
      return;
    }
    if (password !== confirmPassword) {
      console.log('Passwords do not match');
      Alert.alert('Error', 'Passwords do not match!');
      return;
    }
    const payload = {
      username,
      email,
      password,
    };
    console.log('Payload:', payload);
    sendOtp(email);
    navigation.navigate('Otp', {payload: payload});
    // try {
    //   const result = await callApi('/auth/register', payload, 'POST');
    //   console.log('Result:', result);
    //   if (result.statusCode === 201) {
    //     console.log('201');
    //     console.log(result);

    //     // navigation.navigate('SetupInit');
    //     try {
    //       await AsyncStorage.setItem(
    //         'userData',
    //         JSON.stringify(result.data.user),
    //       );
    //       console.log('User data saved to AsyncStorage');
    //       sendOtp(email);
    //       navigation.navigate('Otp', {email: form.email});
    //       Alert.alert('Success', 'User registered successfully!');
    //     } catch (e) {
    //       console.log('Failed to save user data to AsyncStorage', e);
    //     }
    //   } else {
    //     console.log('else');
    //     Alert.alert('Error', result.data || 'Something went wrong');
    //   }
    // } catch (error) {
    //   console.error(error);
    //   Alert.alert('Error', 'Failed to register. Please try again later.');
    // }
  };
  return (
    <ScrollView className="flex-1">
      {/* Back Arrow */}
      <TouchableOpacity
        className="absolute top-4 left-4"
        onPress={() => navigation.goBack()}>
        <Text className="text-defaultText text-[25px]">
          <Icon name="chevron-left" color={'#000'} size={45} />
        </Text>
      </TouchableOpacity>

      {/* Illustration */}
      <View className="items-center mt-5 mb-6">
        <Image source={SignupHome} resizeMode="contain" className="w-65 h-50" />
      </View>

      <View className="px-8  flex flex-col justify-between h-[550px]">
        <View>
          {/* Title */}
          <Text
            style={{fontSize: 34}}
            className="text-[#383737] font-semibold text-center mb-2">
            Register Account
          </Text>
          <Text
            className="text-center  text-[#383737] mb-8 ml-1"
            style={{fontSize: 11.5}}>
            Register your account to get started with the app
          </Text>

          {/* Full Name Input */}
          <InputField
            pl="Enter Your Full Name"
            handleChange={(value: any) => setForm({...form, username: value})}
            value={form.username}
          />
          {error.username ? (
            <Text className="p-1 m-1" style={{color: 'red', fontSize: 12}}>
              {error.username}
            </Text>
          ) : null}
          {/* Email Input */}
          <InputField
            pl="Enter Your Email"
            handleChange={(value: any) => setForm({...form, email: value})}
            value={form.email}
          />
          {error.email ? (
            <Text className="p-1 m-1" style={{color: 'red', fontSize: 12}}>
              {error.email}
            </Text>
          ) : null}

          {/* Password Input */}
          <InputField
            pl="Enter Your Password"
            handleChange={(value: any) => setForm({...form, password: value})}
            secureTextEntry
            value={form.password}
          />
          {error.password ? (
            <Text className="p-1 m-1" style={{color: 'red', fontSize: 12}}>
              {error.password}
            </Text>
          ) : null}

          {/* Confirm Password Input */}
          <InputField
            pl="Re-Enter Your Password"
            handleChange={(value: any) =>
              setForm({...form, confirmPassword: value})
            }
            secureTextEntry
            value={form.confirmPassword}
          />

          {/* Terms and Conditions */}
          <View className="flex-row items-center mb-6">
            <Text style={{fontSize: 12}} className="text-sm text-gray-600 pl-5">
              By creating an account, you are accepting{' '}
              <Text className="font-semibold text-indigo-600">
                Terms & Conditions
              </Text>
            </Text>
          </View>
        </View>

        <ScrollView>
          {/* Register Button */}
          <View className="">
            <AuthButton btnLabel="Register" navTo="" onPress={handleRegister} />
          </View>

          {/* Sign In Link */}
          <View className="flex-row mt-3 justify-center">
            <Text className="text-gray-500">Already have an account?</Text>
            <TouchableOpacity>
              <Text
                className="text-[#5108C4] ml-1 font-[500]"
                onPress={() => navigation.navigate('Login')}>
                Sign in
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
};

export default SignupForm;
