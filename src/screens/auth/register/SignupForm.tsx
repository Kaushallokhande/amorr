import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import RegisterImageComp from '../../../AssetsComponents/RegisterImageComp.tsx';
import MyCheckBox from '../../../components/MyCheckBox.tsx';
import BackButton from '../../../components/BackButton.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { useToast } from "react-native-toast-notifications";

const SignupForm = ({ navigation }: any) => {
  const toast = useToast();
    const [isCheckBoxSelected, setCheckBoxSelected] = useState(false);
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
    const [containerHeight, setContainerHeight] = useState(Dimensions.get('window').height); // Default to screen height
    const [containerWidth, setContainerWidth] = useState(Dimensions.get('window').width); // Default to screen height
    const ratioBig = (Dimensions.get('window').height / Dimensions.get('window').width) >= 2;
  const sendOtp = async (userEmail: any) => {
    try {
      const response = await callApi('/auth/send-email-otp', { email: userEmail }, 'POST');
      if (response.status === 200) {
        console.log('OTP sent successfully');
      } else {
        toast.show(response.message || 'Failed to send OTP', {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
      }
    } catch (error) {
      console.error(error);
      toast.show("Failed to send OTP. Please try again later.", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
    }
  };

  // Function to handle the registration
  const handleRegister = async () => {
    const { username, email, password, confirmPassword } = form;
    console.log('username:', username);
    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      console.log('Form incomplete');
      toast.show("All fields are required!", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
      return;
    }
    if (password !== confirmPassword) {
      console.log('Passwords do not match');
      toast.show("Passwords do not match!", {
              type: "danger",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
      return;
    }
    if( !isCheckBoxSelected ) {
        toast.show("Accept Terms & Conditions to continue !", {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
    }
    const payload = {
      username,
      email,
      password,
    };
    console.log('Payload:', payload);
    try {
      const result = await callApi('/auth/register', payload, 'POST');
      console.log('Result:', result);
      if (result.statusCode === 201) {
        console.log('201');
        console.log(result);
        
        // navigation.navigate('SetupInit');
        try {
          await AsyncStorage.setItem('userData', JSON.stringify(result.data.user));
          console.log('User data saved to AsyncStorage');
          sendOtp(email);
          navigation.navigate('Otp');
          toast.show("User registered successfully!", {
              type: "success",
              placement: "bottom",
              duration: 2000,
              offset: 30,
              animationType: "slide-in",
            });
        } catch (e) {
          console.log('Failed to save user data to AsyncStorage', e);
        }
      } else {
        console.log("else");
        toast.show(result.message || 'Something went wrong', {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
      } 
    } catch (error) {
      console.error(error);
      toast.show("Failed to register. Please try again later.", {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Back Arrow */}
      <BackButton navigation={navigation} />

      {/* Illustration */}
      <View className="items-center mt-12 mb-6">{
        (containerHeight>containerWidth)
        ? <RegisterImageComp height={containerHeight*0.3} width={containerWidth*0.8} />
        : <RegisterImageComp height={containerHeight*0.6} width={containerWidth*0.8} />
      }</View>

      <View className="px-8 flex flex-col justify-between">
        <View>
          {/* Title */}
          <Text
            style={{ fontSize: ratioBig ? rf(4) : rf(5)  }}
            className="text-[#383737] font-semibold text-center mb-2">
            Register Account
          </Text>
          <Text
            className="text-center  text-[#383737] mb-8 ml-1"
            style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }}>
            Register your account to get started with the app
          </Text>

          {/* Full Name Input */}
          <InputField
            pl="Enter Your Full Name"
            handleChange={(value: any) => setForm({ ...form, username: value })}
            value={form.username}
          />
          {/* Email Input */}
          <InputField
            pl="Enter Your Email"
            handleChange={(value: any) => setForm({ ...form, email: value })}
            value={form.email}
          />

          {/* Password Input */}
          <InputField
            pl="Enter Your Password"
            handleChange={(value: any) => setForm({ ...form, password: value })}
            secureTextEntry
            value={form.password}
          />

          {/* Confirm Password Input */}
          <InputField
            pl="Re-Enter Your Password"
            handleChange={(value: any) =>
              setForm({ ...form, confirmPassword: value })
            }
            secureTextEntry
            value={form.confirmPassword}
          />

          {/* Terms and Conditions */}
          <View className="flex-row items-center justify-start mb-6 ">
            <MyCheckBox
              checked={isCheckBoxSelected}
              setChecked={setCheckBoxSelected}
            />
            <Text style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }} className="text-sm text-gray-600 pl-5">
              By creating an account, you are accepting{' '}
              <Text className="font-semibold text-[#5108C4]">
                Terms & Conditions
              </Text>
            </Text>
          </View>
        </View>

          {/* Register Button */}
          <View>
            <AuthButton btnLabel="Register" navTo="" onPress={handleRegister} />
          </View>

          {/* Sign In Link */}
          <View className="flex-row mt-3 mb-5 justify-center">
            <Text className="text-gray-500" style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }} >Already have an account?</Text>
            <TouchableOpacity>
              <Text style={{ fontSize: ratioBig ? rf(1.7) : rf(2) }}
                className="text-[#5108C4] ml-2 font-[500]"
                onPress={() => navigation.navigate('Login')}>
                Sign in
              </Text>
            </TouchableOpacity>
          </View>
      </View>
    </ScrollView>
  );
};


export default SignupForm;
