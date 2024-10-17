import React, { useEffect, useState, useRef } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Animated, Image, Keyboard } from 'react-native';
import SignupHome from '../../../../assets/SignupHome.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
//import { ScrollView } from 'react-native-gesture-handler';


const SignupForm = ({ navigation }: any) => {
  const [checked, setChecked] = React.useState(false);
  const [form, setForm] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
  });

  const handleInputChange = (name:any, value:any) => {
    setForm({ ...form, [name]: value });
  };

  return (
    <ScrollView className="flex-1 ">
      {/* Back Arrow */}
      <TouchableOpacity className="absolute top-4 left-4">
        <Text className="text-2xl">{'<'}</Text>
      </TouchableOpacity>

      {/* Illustration */}
      <View className="items-center mt-5 mb-6">
        <Image source={SignupHome} resizeMode="contain" className="w-65 h-50" />
      </View>

      <View className="px-8 flex flex-col justify-between h-[550px]">
        <View>
          {/* Title */}
          <Text
            style={{ fontSize: 34 }}
            className=" text-[#383737] font-semibold text-center mb-2">
            Register Account
          </Text>
          <Text
            className="text-center  text-[#383737] mb-8 ml-1"
            style={{ fontSize: 11.5 }}>
            Register your account to get started with the app
          </Text>

          {/* Full Name Input */}
          <InputField pl="Enter Your Full Name" handleChange={handleInputChange} />

          <InputField pl="Enter Your Mobile Number" handleChange={handleInputChange} />


          {/* Password Input */}
          {/* <FloatingLabelInput
          //className="border border-[#383737] bg-[#FFFFFF] rounded-2xl px-4 py-3 mb-6"
          label="Create Password"
          placeholder="Create Password"
          // placeholderTextColor="gray"
          value={form.password}
          onChangeText={(value) => handleInputChange('password', value)}
        /> */}
          <InputField pl="Enter Your Password" handleChange={handleInputChange} />
          <InputField pl="Re-Enter Your Password" handleChange={handleInputChange} />

          {/* Terms and Conditions */}
          <View className="flex-row items-center mb-6">

            <Text style={{ fontSize: 12 }} className="text-sm text-gray-600 pl-5">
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
            <AuthButton btnLabel="Register" navTo="Adhaar" navigation={navigation} />
          </View>

          {/* Sign In Link */}
          <View className="flex-row mt-3 justify-center">
            <Text className="text-gray-500">Already have an account?</Text>
            <TouchableOpacity>
              <Text className="text-[#5108C4] ml-1 font-[500]" onPress={() => navigation.navigate('Login')}>Sign in</Text>
            </TouchableOpacity>
          </View>
          </ScrollView>
      </View>
    </ScrollView>
  );
};

export default SignupForm;
