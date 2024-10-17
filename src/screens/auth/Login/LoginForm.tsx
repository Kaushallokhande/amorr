import { View, Text, Image,ScrollView, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import LoginImage from '../../../../assets/LoginImage.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';

export default function LoginForm({ navigation } : any) {

  const [loginWOtp, setLoginWOtp] = useState(false);

  return (
    <ScrollView className="flex-1">
      <View className="w-full h-auto" style={{ borderBottomRightRadius: 60, borderBottomLeftRadius: 70, borderBottomEndRadius: 50 }} >
        <View className="w-[100vw] h-auto">
          <Image className="w-full h-[500px]" source={LoginImage} />
        </View>
      </View>
      <View className='mx-auto pt-8 w-full flex flex-col items-center'>
        <View className="w-[80%]">
          <InputField pl="Enter Your Mobile Number" />
          {!loginWOtp && <InputField pl="Enter Your Password" />}
        </View>

        <View className="flex-row justify-between w-[80%] mb-5">
          {/* <Text className="text-black">Don't have an account?</Text> */}
          <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
            <Text className="text-defaultText">Or signup using {loginWOtp ? "Password" : "OTP"}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Otp')}>
            <Text className="text-b-300 text-[#33A3FF] font-[500]">Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View className="w-[80%]">
          <AuthButton btnLabel={loginWOtp ? "Continue" : "Login"} navTo="Otp" navigation={navigation} />
        </View>
        <View className="flex-row mt-2 justify-center">
          <Text className="text-black">Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text className="text-b-300 text-[#994ECC] font-[500] ml-1">Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className={`w-[90%] mx-auto ${loginWOtp ? "mt-32" : "mt-16"}`}>
        <Text className="text-center text-[12px] p-7 text-gray-400">By Continue To Login , You Accept Our Company's Term & Conditions And Privacy Policies</Text>
      </View>
    </ScrollView>
  );
}


/* COMMENTS BY AYUSH */
// MX is not auto in login form
// TnC lines should be at the bottom of the page
// give text color always to "text-defaultText"