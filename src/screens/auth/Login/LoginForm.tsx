// import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
// import React, { useState } from 'react';
// import LoginImage from '../../../../assets/LoginImage.png';
// import AuthButton from '../../../components/AuthButton';
// import InputField from '../../../components/InputField';
// import callApi from '../../../util/api';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function LoginForm({ navigation }: any) {
//   const [loginWOtp, setLoginWOtp] = useState(false);
//   const [form, setForm] = useState({ email: '', password: '' });

//   const sendOtp = async (userEmail: any) => {
//     try {
//       const response = await callApi('/auth/send-email-otp', { email: userEmail }, 'POST');
//       if (response.status === 200) {
//         console.log('OTP sent successfully');
//       } else {
//         Alert.alert('Error', response.message || 'Failed to send OTP');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Failed to send OTP. Please try again later.');
//     }
//   };

//   const handleLogin = async () => {
//     const { email, password } = form;

//     if (!email || (!loginWOtp && !password)) {
//       Alert.alert('Error', 'All fields are required!');
//       return;
//     }
//     if (!loginWOtp) {
//       try {
//         console.log('Logging in with email and password...');
//         const result = await callApi('/auth/login', { email, password }, 'POST');
//         if (result.statusCode === 201) {
//           console.log('Login successful.');
//           AsyncStorage.setItem('userData', JSON.stringify(result.data));

//           if (!result.data?.isEmailVerified) {
//             console.log('Email not verified. Sending OTP...');
//             sendOtp(email);
//             navigation.navigate('Otp');
//           } else {
//             console.log('Email verified. Fetching profile...');
//             const userID = result.data.profileID;
//             console.log(userID, 'userID');
//             const profileResponse = await callApi(
//               '/profile/fetch/id',
//               { profileID: userID },
//               'POST',
//             );
//             console.log(profileResponse, 'profile');

//             if (profileResponse.statusCode === 200) {
//               const profile = profileResponse.data;

// if (!profile.dob || !profile.height || !profile.location || !profile.gender || !profile.lookingFor || profile.dob === "" || profile.bio === "" || profile.height === "" || profile.location === "" || profile.gender === "" || profile.lookingFor === "") {
//   console.log('Profile incomplete. Redirecting to setup init...');
//   navigation.navigate('SetupInit');
// } else if (!profile.specInterests || profile.specInterests.length === 0) {
//   console.log('No special interests. Redirecting to KnowYouBetter...');
//   navigation.navigate('KnowYouBetter');
// } else if (!profile.promptsAnswers || profile.promptsAnswers.length === 0) {
//   console.log('No prompts answers. Redirecting to PromptAndAnswers...');
//   navigation.navigate('PromptAndAnswers');
// } else if (!profile.interests || profile.interests.length === 0) {
//   console.log('No interests. Redirecting to MultipleInterests...');
//   navigation.navigate('MultipleInterests');
// } else if (!profile.userPhotos || profile.userPhotos.length === 0) {
//   console.log('No user photos. Redirecting to YourBestShots...');
//   navigation.navigate('YourBestShots');
// } else {
//   console.log('Profile complete. Redirecting to MainStack...');
//   navigation.navigate('MainStack');
// }
//             } else {
//               Alert.alert('Error', 'Failed to fetch profile details.');
//             }
//           }
//         } else {
//           Alert.alert('Error', result.message || 'Something went wrong');
//         }
//       } catch (error) {
//         console.error(error);
//         Alert.alert('Error', 'Failed to login. Please try again later.');
//       }
//     } else {
//     }
//   };

//   return (
//     <ScrollView className="flex-1">
//       <View
//         className="w-full h-auto"
//         // eslint-disable-next-line react-native/no-inline-styles
//         style={{
//           borderBottomRightRadius: 60,
//           borderBottomLeftRadius: 70,
//           borderBottomEndRadius: 50,
//         }}>
//         <View className="w-[100vw] h-auto">
//           <Image className="w-full h-[500px]" source={LoginImage} />
//         </View>
//       </View>
//       <View className="mx-auto pt-8 w-full flex flex-col items-center">
//         <View className="w-[80%]">
//           <InputField
//             pl="Enter Your Email ID"
//             handleChange={(value: any) => setForm({ ...form, email: value })}
//             value={form.email}
//           />
//           {!loginWOtp && (
//             <InputField
//               pl="Enter Your Password"
//               handleChange={(value: any) => setForm({ ...form, password: value })}
//               secureTextEntry
//               value={form.password}
//             />
//           )}
//         </View>
//         <View className="flex-row justify-between w-[80%] mb-5">
//           <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
//             <Text className="text-defaultText">
//               Or signup using {loginWOtp ? 'Password' : 'OTP'}
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => navigation.navigate('Otp')}>
//             <Text className="text-b-300 text-[#33A3FF] font-[500]">
//               Forgot Password?
//             </Text>
//           </TouchableOpacity>
//         </View>
//         <View className="w-[80%]">
//           <AuthButton
//             btnLabel={loginWOtp ? 'Continue' : 'Login'}
//             navTo=""
//             onPress={handleLogin}
//           />
//         </View>
//         <View className="flex-row mt-2 justify-center">
//           <Text className="text-black">Don't have an account?</Text>
//           <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
//             <Text className="text-b-300 text-[#994ECC] font-[500] ml-1">
//               Signup
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//       <View className={`w-[90%] mx-auto ${loginWOtp ? 'mt-32' : 'mt-16'}`}>
//         <Text className="text-center text-[12px] p-7 text-gray-400">
//           By Continue To Login , You Accept Our Company's Term & Conditions And
//           Privacy Policies
//         </Text>
//       </View>
//     </ScrollView>
//   );
// }

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import LoginImage from '../../../../assets/LoginImage.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function LoginForm({navigation}: any) {
  const [loginWOtp, setLoginWOtp] = useState(false);
  const [form, setForm] = useState({email: '', password: ''});
  const [isPasswordVisible, setIsPasswordVisible] = useState(true);

  const sendOtp = async (userEmail: any) => {
    try {
      const response = await callApi(
        '/auth/send-email-otp',
        {email: userEmail, isforgotemail: false},
        'POST',
      );
      if (response.statusCode === 200) {
        console.log('OTP sent successfully');
        navigation.navigate('Otp', {email: userEmail});
      } else {
        Alert.alert('Error', response.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to send OTP. Please try again later.');
    }
  };
  const handleLogin = async () => {
    console.log('logging in...');
    const {email, password} = form;

    if (!email || (!loginWOtp && !password)) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }
    if (!loginWOtp) {
      try {
        const result = await callApi('/auth/login', {email, password}, 'POST');
        if (result.statusCode === 200) {
          AsyncStorage.setItem('userData', JSON.stringify(result.data));

          if (!result.data?.isEmailVerified) {
            sendOtp(email);
            navigation.navigate('EmailOtp');
          } else {
            const userID = result.data.profileID;
            console.log(userID, 'userID');
            const profileResponse = await callApi(
              '/profile/fetch/id',
              {profileID: userID},
              'POST',
            );
            console.log(profileResponse, 'profile');

            if (profileResponse.statusCode === 200) {
              const profile = profileResponse.data;

              if (
                !profile.dob ||
                !profile.height ||
                !profile.location ||
                !profile.gender ||
                !profile.lookingFor ||
                profile.dob === '' ||
                profile.bio === '' ||
                profile.height === '' ||
                profile.location === '' ||
                profile.gender === '' ||
                profile.lookingFor === ''
              ) {
                console.log('Profile incomplete. Redirecting to setup init...');
                navigation.navigate('SetupInit');
              } else if (
                !profile.specInterests ||
                profile.specInterests.length === 0
              ) {
                console.log(
                  'No special interests. Redirecting to KnowYouBetter...',
                );
                navigation.navigate('KnowYouBetter');
              } else if (
                !profile.promptsAnswers ||
                profile.promptsAnswers.length === 0
              ) {
                console.log(
                  'No prompts answers. Redirecting to PromptAndAnswers...',
                );
                navigation.navigate('PromptAndAnswers');
              } else if (!profile.interests || profile.interests.length === 0) {
                console.log(
                  'No interests. Redirecting to MultipleInterests...',
                );
                navigation.navigate('MultipleInterests');
              } else if (
                !profile.userPhotos ||
                profile.userPhotos.length === 0
              ) {
                console.log('No user photos. Redirecting to YourBestShots...');
                navigation.navigate('YourBestShots');
              } else {
                console.log('Profile complete. Redirecting to MainStack...');
                navigation.navigate('MainStack');
              }
            } else {
              Alert.alert('Error', 'Failed to fetch profile details.');
            }
          }
        } else {
          Alert.alert('Error', result.message || 'Something went wrong');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to login. Please try again later.');
      }
    } else {
    }
  };
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <ScrollView className="flex-1">
      <View
        className="w-full h-auto"
        // eslint-disable-next-line react-native/no-inline-styles
        style={{
          borderBottomRightRadius: 60,
          borderBottomLeftRadius: 70,
          borderBottomEndRadius: 50,
        }}>
        <View className="w-[100vw] h-auto">
          <Image className="w-full h-[500px]" source={LoginImage} />
        </View>
      </View>
      <View className="mx-auto pt-8 w-full flex flex-col items-center">
        <View className="w-[80%]">
          <InputField
            pl="Enter Your Email ID"
            handleChange={(value: any) => setForm({...form, email: value})}
            value={form.email}
          />
          <View className='flex flex-row '>
            {!loginWOtp && (
              <InputField
                pl="Enter Your Password"
                handleChange={(value: any) =>
                  setForm({...form, password: value})
                }
                secureTextEntry={isPasswordVisible}
                value={form.password}
              />
            )}
            <TouchableOpacity className='pt-3 pl-1' onPress={togglePasswordVisibility}>
              <Icon
                name={isPasswordVisible ? 'visibility-off' : 'visibility'}
                size={24}
                color="gray"
              />
            </TouchableOpacity>
          </View>
        </View>
        <View className="flex-row justify-between w-[80%] mb-5">
          <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
            <Text className="text-defaultText">
              Or signup using {loginWOtp ? 'Password' : 'OTP'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('SendOtp')}>
            <Text className="text-b-300 text-[#33A3FF] font-[500]">
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>
        <View className="w-[80%]">
          <AuthButton
            btnLabel={loginWOtp ? 'Continue' : 'Login'}
            navTo=""
            onPress={!loginWOtp ? handleLogin : () => sendOtp(form.email)}
          />
        </View>
        <View className="flex-row mt-2 justify-center">
          <Text className="text-black">Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text className="text-b-300 text-[#994ECC] font-[500] ml-1">
              Signup
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className={`w-[90%] mx-auto ${loginWOtp ? 'mt-32' : 'mt-16'}`}>
        <Text className="text-center text-[12px] p-7 text-gray-400">
          By Continue To Login , You Accept Our Company's Term & Conditions And
          Privacy Policies
        </Text>
      </View>
    </ScrollView>
  );
}
