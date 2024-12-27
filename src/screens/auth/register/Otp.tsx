import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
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
import AsyncStorage from '@react-native-async-storage/async-storage';

const Otp = ({ navigation, route }: any) => {
  const toast = useToast();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [curUser, setCurUser] = useState();
  const [loading, setLoading] = useState(false);
  const useremail = route.params?.email;
  const PayloadSingupForm = route?.params?.payload;
  const [email, setEmail] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    const getEmail = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setEmail(user?.email);
    };
    getEmail();
  }, []);

  const sendOtp = async (userEmail: any) => {
    try {
      const response = await callApi(
        '/auth/send-email-otp',
        { email: userEmail, isforgotemail: false },
        'POST',
      );
      if (response.statusCode === 200) {
        console.log('OTP sent successfully');
      } else {
        toast.show('Failed to send OTP', {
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

  const verifyOtpForLogin = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 4) {
      Alert.alert('Error', 'Please enter the full OTP');
      return;
    }

    try {
      const result = await callApi(
        '/auth/login',
        { email: useremail, otp: otpValue },
        'POST',
      );
      if (result.statusCode === 200) {
        AsyncStorage.setItem('userData', JSON.stringify(result.data));
        const userID = result.data.profileID;
        const profileResponse = await callApi(
          '/profile/fetch/id',
          { profileID: userID },
          'POST',
        );

        if (profileResponse.statusCode === 200) {
          const profile = profileResponse.data;
          if (
            !profile.dob ||
            !profile.height ||
            !profile.location ||
            !profile.gender ||
            !profile.lookingFor
          ) {
            navigation.navigate('SetupInit');
          } else if (!profile.specInterests || profile.specInterests.length === 0) {
            navigation.navigate('KnowYouBetter');
          } else if (!profile.promptsAnswers || profile.promptsAnswers.length === 0) {
            navigation.navigate('PromptAndAnswers');
          } else if (!profile.interests || profile.interests.length === 0) {
            navigation.navigate('MultipleInterests');
          } else if (!profile.userPhotos || profile.userPhotos.length === 0) {
            navigation.navigate('YourBestShots');
          } else {
            navigation.navigate('MainStack');
          }
        } else {
          Alert.alert('Error', 'Failed to fetch profile details.');
        }
      } else {
        Alert.alert('Error', result.message || 'Something went wrong');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to login. Please try again later.');
    }
  };

  const resendOtp = () => {
    sendOtp(email);
  };

  const handleOtpChange = (value, index) => {
    const otpArray = [...otp];
    otpArray[index] = value;
    setOtp(otpArray);

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace') {
      const otpArray = [...otp];
      if (otp[index] === '' && index > 0) {
        otpArray[index - 1] = '';
        setOtp(otpArray);
        inputRefs.current[index - 1]?.focus();
      } else {
        otpArray[index] = '';
        setOtp(otpArray);
      }
    }
  };

  const verifyOtp = async () => {
    console.log(email);
    const otpValue = otp.join('');
    const payload = {
      email: email,
      otp: otpValue,
    };

    try {
      const response = await callApi('/auth/verify-email-otp', payload, 'POST');
      if (response.statusCode === 200) {
        toast.show("Email verified successfully", {
          type: "success",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
        // try {
        //   const result = await callApi(
        //     '/auth/register',
        //     PayloadSingupForm,
        //     'POST',
        //   );
        //   if (result.statusCode === 201) {
        //     await AsyncStorage.setItem(
        //       'userData',
        //       JSON.stringify(result.data.user),
        //     );
        //     Alert.alert('Success', 'User registered successfully!');
        //   } else {
        //     Alert.alert('Error', result.data || 'Something went wrong');
        //   }
        // } catch (error) {
        //   Alert.alert('Error', 'Failed to register. Please try again later.');
        // }
        navigation.navigate('SetupInit');
        // Alert.alert('Success', 'Email verified successfully');
      } else {
        toast.show('Something went wrong', {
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
      <View className="w-full h-full pt-[60px] flex flex-col justify-between">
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
              {email?.slice(0, 3)}*****{email?.slice(-12)}
            </Text>
          </Text>
          <TouchableOpacity className="flex flex-row items-center justify-center">
            <Text className="text-indigo-600 text-center mr-1"
              style={{ fontSize: rf(1.6) }}>
              Edit Email
            </Text>
            <Icon name="pencil" color={'#4f46e5'} size={18} />
          </TouchableOpacity>
          {/* <View className="flex flex-row justify-center space-x-4">
                <OTPInput otp={otp} setOtp={setOtp}/> */}
          <View className="flex flex-row justify-center mt-8 space-x-4">
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                value={digit}
                onChangeText={value => handleOtpChange(value, index)}
                keyboardType="numeric"
                maxLength={1}
                className="w-12 h-12 text-center border border-inputBg2 text-xl rounded-xl bg-inputBg2"
                onKeyPress={e => handleKeyPress(e, index)}
                ref={ref => (inputRefs.current[index] = ref)}
              />
            ))}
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
        <View className="w-[95%] mx-auto pb-[2.5vw]">
          <AuthButton
            btnLabel={loading ? 'Verifying...' : 'Verify'}
            onPress={!email ? verifyOtpForLogin : verifyOtp}
            navTo=""
            disabled={loading}
          />
        </View>
      </View>
    </View >
  );
};

export default Otp;
