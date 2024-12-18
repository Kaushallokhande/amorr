import React, {useEffect, useState, useRef} from 'react';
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
import callApi from '../../../util/api';
import {getCurUser} from '../../../util/getUser';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Otp = ({navigation, route}: any) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [curUser, setCurUser] = useState();
  const [loading, setLoading] = useState(false);
  const useremail = route.params?.email;
  const PayloadSingupForm = route.params?.payload;
  const [email, setEmail] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    const getEmail = async () => {
      const user = await getCurUser();
      setCurUser(user);
      setEmail(PayloadSingupForm?.email);
    };
    getEmail();
  }, []);

  const sendOtp = async (userEmail: any) => {
    try {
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

  const verifyOtpForLogin = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 4) {
      Alert.alert('Error', 'Please enter the full OTP');
      return;
    }

    try {
      const result = await callApi(
        '/auth/login',
        {email: useremail, otp: otpValue},
        'POST',
      );
      if (result.statusCode === 200) {
        AsyncStorage.setItem('userData', JSON.stringify(result.data));
        const userID = result.data.profileID;
        const profileResponse = await callApi(
          '/profile/fetch/id',
          {profileID: userID},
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
    console.log(PayloadSingupForm?.email);
    const otpValue = otp.join('');
    const payload = {
      email: PayloadSingupForm?.email,
      otp: otpValue,
    };

    try {
      const response = await callApi('/auth/verify-email-otp', payload, 'POST');
      if (response.statusCode === 200) {
        try {
          const result = await callApi(
            '/auth/register',
            PayloadSingupForm,
            'POST',
          );
          if (result.statusCode === 201) {
            await AsyncStorage.setItem(
              'userData',
              JSON.stringify(result.data.user),
            );
            Alert.alert('Success', 'User registered successfully!');
          } else {
            Alert.alert('Error', result.data || 'Something went wrong');
          }
        } catch (error) {
          Alert.alert('Error', 'Failed to register. Please try again later.');
        }
        navigation.navigate('SetupInit');
        Alert.alert('Success', 'Email verified successfully');
      } else {
        Alert.alert('Error', response.message || 'Something went wrong');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to verify OTP. Please try again later.');
    }
  };

  return (
    <View className="flex-1 items-center justify-center">
      <View className="w-full px-6 h-full py-[60px] flex flex-col justify-between">
        <TouchableOpacity
          className="absolute top-4 left-4"
          onPress={() => navigation.goBack()}>
          <Image source={leftArrow} className="h-9 w-9" resizeMode="contain" />
        </TouchableOpacity>
        <View className="mx-auto">
          <Image source={OtpHome} className="" />
        </View>
        <View className="pb-[40px]">
          <Text className="text-[35px] font-semibold text-center text-black">
            OTP Verification
          </Text>
          <Text className="text-center text-blue-500 mt-2">
            Enter The OTP Sent on{' '}
            <Text className="font-semibold">
              {email?.slice(0, 3)}*****{email?.slice(-12)}
            </Text>
          </Text>
          <TouchableOpacity>
            <Text className="text-indigo-600 text-center underline">
              Edit Email
            </Text>
          </TouchableOpacity>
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
            <Text className="flex flex-row justify-center mt-4 text-defaultText">
              Didn't receive the OTP?
            </Text>
            <TouchableOpacity onPress={resendOtp}>
              <Text className="text-indigo-600 ml-2 mt-4">Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View className="">
          <AuthButton
            btnLabel={loading ? 'Verifying...' : 'Verify'}
            onPress={!PayloadSingupForm.email ? verifyOtpForLogin : verifyOtp}
            navTo=""
            disabled={loading}
          />
        </View>
      </View>
    </View>
  );
};

export default Otp;
