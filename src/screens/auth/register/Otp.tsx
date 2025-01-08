import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Keyboard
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
  const [otp, setOtp] = useState("");
  const [curUser, setCurUser] = useState();
  const [loading, setLoading] = useState(false);
  const useremail = route.params?.email || "omsingh32123@gmail.com";
  const PayloadSingupForm = route?.params?.payload;
  const [email, setEmail] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const getEmail = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setEmail(user?.email);
    };
    getEmail();
  }, []);

  const focusInput = () => {
    // Programmatically focus the input field
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };
  const sendOtp = async (userEmail: any, isforgotemail: any) => {
    try {
      const response = await callApi(
        '/auth/send-email-otp',
        { email: userEmail, isforgotemail: isforgotemail },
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
    const otpValue = otp;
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
    sendOtp(email, true);
  };
  const handleInputChange = (text) => {
    if(text.length <= 4)
      setOtp(text);
  };
  const verifyOtp = async () => {
    console.log(email);
    const otpValue = otp;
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
        navigation.navigate('SetupInit');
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
              {useremail?.slice(0, 3)}*****{useremail?.slice(-10)}
            </Text>
          </Text>
          <TouchableOpacity 
            onPress={()=> navigation.goBack()}
            className="flex flex-row items-center justify-center">
            <Text className="text-indigo-600 text-center mr-1"
              style={{ fontSize: rf(1.6) }}>
              Edit Email
            </Text>
            <Icon name="pencil" color={'#4f46e5'} size={18} />
          </TouchableOpacity>
          {/* <View className="flex flex-row justify-center space-x-4">
                <OTPInput otp={otp} setOtp={setOtp}/> */}
          <View className="flex flex-col justify-center items-center mt-8 space-x-4">
          <TextInput
            ref={inputRef}
            style={{opacity: 0, height: hp('0%'), width: wp('0%'), }}
            value={otp}
            onChangeText={handleInputChange}
            keyboardType="numeric"  // Ensures only numbers can be entered
          />
            <View className="flex flex-row -mt-3">
            {[0,1,2,3].map((digit, index) => (
              <>
                { otp[digit] && <TouchableOpacity 
                  key={index}
                  onPress={focusInput}
                  className="border border-gray-400 bg-gray-200 mx-3 rounded-lg items-center justify-center"
                  style={{ height: hp('7%'), width: wp('10%') }}
                  >
                  <Text 
                    style={{ fontSize: rf(3) }}
                    className="m-0 bg-gray-200 text-center text-black">
                      {otp[digit]}
                    </Text>
                </TouchableOpacity>}
                { !otp[digit] && <TouchableOpacity 
                  key={index}
                  onPress={focusInput}
                  className="border border-gray-400 bg-white mx-3 rounded-lg items-center justify-center"
                  style={{ height: hp('7%'), width: wp('10%') }}
                  >
                  <Text 
                    style={{ fontSize: rf(3) }}
                    className="m-0 bg-gray-200 text-center text-black">
                      {otp[digit]}
                    </Text>
                </TouchableOpacity>}
              </>
            ))}
            </View>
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
