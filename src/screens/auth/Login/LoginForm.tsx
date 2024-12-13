import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import React, { useState } from 'react';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginImageComp from '../../../AssetsComponents/LoginImageComp.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import LoginImageSmallComp from '../../../AssetsComponents/LoginImageSmallComp.tsx';
import { useToast } from "react-native-toast-notifications";

export default function LoginForm({ navigation }: any) {
  const toast = useToast();
  const [alerted, setAlerted] = useState(false);
  const [loginWOtp, setLoginWOtp] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [containerHeight, setContainerHeight] = useState(Dimensions.get('window').height); // Default to screen height
  const [containerWidth, setContainerWidth] = useState(Dimensions.get('window').width); // Default to screen height
  const ratioBig = (Dimensions.get('window').height / Dimensions.get('window').width) >= 2;
  const portraitMode = Dimensions.get('window').height > Dimensions.get('window').width;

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
  const handleLogin = async () => {
    const { email, password } = form;

    if (!email || (!loginWOtp && !password)) {
        toast.show("All fields are necessary!", {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      setAlerted(true);
      return;
    }

    try {
      const result = await callApi('/auth/login', { email, password }, 'POST');
      if (result.statusCode === 200) {
        AsyncStorage.setItem('userData', JSON.stringify(result.data));

        if (!result.data?.isEmailVerified) {
          sendOtp(email);
          navigation.navigate('Otp');
        } else {
          const userID = result.data.profileID;
          console.log(userID, "userID");
          const profileResponse = await callApi('/profile/fetch/id', { profileID: userID }, 'POST');
          console.log(profileResponse, "profile");

          if (profileResponse.statusCode === 200) {
            const profile = profileResponse.data;

            if (!profile.dob || !profile.height || !profile.location || !profile.gender || !profile.lookingFor || profile.dob === "" || profile.bio === "" || profile.height === "" || profile.location === "" || profile.gender === "" || profile.lookingFor === "") {
              navigation.navigate('SetupInit');
            } else {
              navigation.navigate('MainStack');
            }
          } else {
            toast.show("Failed to fetch profile details.", {
                type: "danger",
                placement: "bottom",
                duration: 2000,
                offset: 30,
                animationType: "slide-in",
              });
          }
        }
      } else {
        toast.show(result.message || 'Something went wrong', {
                type: "danger",
                placement: "bottom",
                duration: 2000,
                offset: 30,
                animationType: "slide-in",
              });
      }
    } catch (error) {
        toast.show("Failed to login. Please try again later.", {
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
      <View className="flex justify-between"
       style={{
           minHeight: hp('100%')
       }}>
      <View>{
          (containerHeight/containerWidth) > 2
            ? <LoginImageComp width={containerWidth} height={containerHeight*0.5} />
            : <LoginImageSmallComp height={containerHeight/2} width={containerWidth} />
      }</View>
      <View
          className={`mx-auto w-full flex flex-col items-center justify-end`}
          style={{
              resizeMode: 'contain',
              paddingTop: hp('5%'),
          }}
      >
        <View className="w-[85%]">
          <InputField
            pl="Enter Your Email ID"
            alerted={alerted && form.email==''}
            handleChange={(value: any) => setForm({ ...form, email: value })}
            value={form.email}
          />
          {!loginWOtp && (
            <InputField
              pl="Enter Your Password"
              alerted={alerted && form.password==''}
              handleChange={(value: any) => setForm({ ...form, password: value })}
              secureTextEntry
              value={form.password}
            />
          )}
        </View>
        <View className="flex-row justify-between w-[82%]" style={{ marginBottom: hp(4)}}>
          <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
            <Text className="text-defaultText text-xs" style={{ fontSize: rf(1.6)}}>
              Or Sign-In using {loginWOtp ? 'Password' : 'OTP'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('EmailInputForgotPassPage')}>
            <Text className="text text-[#33A3FF] font-[500]" style={{ fontSize: rf(1.6)}}>
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>
        <View className="w-[85%]">
          <AuthButton
            btnLabel={loginWOtp ? 'Continue' : 'Login'}
            navTo=""
            onPress={handleLogin}
          />
        </View>
        <View className={`flex-row mt-2 justify-center`}>
          <Text className="text-black" style={{ fontSize: rf(1.7)}}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text className="text-b-300 text-[#5108C4] font-[500] ml-2" style={{ fontSize: rf(1.7)}}>
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className={`w-full justify-end`}
        style={{
            paddingTop: hp('5%') ,
            paddingBottom: hp('2%')
      }}>
        <Text className="text-center px-7 text-lightGrayText" style={{ fontSize: rf(1.5)}}>
          By Continue To Login , You Accept Our Company's Term & Conditions And
          Privacy Policies
        </Text>
      </View>
      </View>
    </ScrollView>
  );
}
