import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import OtpHome from '../../../../assets/OtpHome.png';
import leftArrow from '../../../../assets/leftArrow.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api'; // Adjust the import path as needed
import { getCurUser } from '../../../util/getUser';
import OTPVerifyImageComp from '../../../AssetsComponents/OTPVerifyImageComp.tsx';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

import OTPInput from '../../../components/Auth/OTPInput.tsx';
import BackButton from '../../../components/BackButton.tsx';
import { useToast } from "react-native-toast-notifications";

const Otp = ({ navigation }: any) => {
  const toast = useToast();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [activeInput, setActiveInput] = useState(0);
  const [curUser, setCurUser] = useState();
  const [email, setEmail] = useState('');

  useEffect(() => {
    const getEmail = async () => {
      const user = await getCurUser();
      setCurUser(user?.user);
      setEmail(user?.email);
    };
    getEmail();
  }, []);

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

  const resendOtp = () => {
    sendOtp(email);
  };

  const handleOtpChange = (value: any, index: any) => {
    let otpArray = [...otp];
    otpArray[index] = value;
    setOtp(otpArray);
    if (value && index < otp.length - 1) {
      setActiveInput(index + 1);
    }
  };


  const handleKeyPress = (e: any, index: any) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '') {
      if (index > 0) {
        setActiveInput(index - 1);
      }
    }
  };

  const handleFocus = (index: any) => {
    setActiveInput(index);
  };

  const verifyOtp = async () => {
    const otpValue = otp.join('');
    const payload = {
      email: email,
      otp: otpValue,
    };

    try {
      const response = await callApi('/auth/verify-email-otp', payload, 'POST');
      console.log(response);
      if (response.statusCode === 200) {
        toast.show("Email verified successfully", {
            type: "success",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
        navigation.navigate('SetupInit');
      } else {
        toast.show(response.message || 'Something went wrong', {
            type: "danger",
            placement: "bottom",
            duration: 2000,
            offset: 30,
            animationType: "slide-in",
          });
      }
    } catch (error) {
      console.error(error);
      toast.show("Failed to verify OTP. Please try again later.", {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <View className="w-full px-6 h-full py-[60px] flex flex-col justify-between">
        <BackButton navigation={navigation} />
        <View className="mx-auto">
          <OTPVerifyImageComp />
        </View>
        <View style={{ paddingBottom: hp('7%') }}>
          <Text
            className=" font-semibold text-center text-black"
            style={{ fontSize: rf(3.7) }}>
            OTP Verification
          </Text>
          <Text className="text-center text-blue-500 mt-2"
            style={{ fontSize: rf(1.6) }}>
            Enter The OTP Sent on{' '}
            <Text className="font-semibold">
              {email?.slice(0, 3)}*****{email?.slice(-3)}
            </Text>
          </Text>
          <TouchableOpacity className="flex flex-row items-center justify-center">
            <Text className="text-indigo-600 text-center mr-1"
            style={{ fontSize: rf(1.6) }}>
              Edit Email
            </Text>
            <Icon name="pencil" color={'#4f46e5'} size={18} />
          </TouchableOpacity>
          <View className="flex flex-row justify-center space-x-4">
                <OTPInput otp={otp} setOtp={setOtp}/>
          </View>
          <View className="flex flex-row justify-center mt-4">
            <Text className="flex flex-row justify-center text-defaultText"
            style={{ fontSize: rf(1.7) }}>
              Didn't receive the OTP?
            </Text>
            <TouchableOpacity onPress={resendOtp}>
              <Text className="text-indigo-600 ml-2"
            style={{ fontSize: rf(1.7) }}>Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View>
          <AuthButton btnLabel="Verify" onPress={verifyOtp} navTo="" />
        </View>
      </View>
    </View>
  );
};

export default Otp;
