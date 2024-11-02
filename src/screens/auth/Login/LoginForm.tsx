<<<<<<< HEAD
// import { View, Text, Image,ScrollView, TextInput, TouchableOpacity } from 'react-native';
// import React, { useState } from 'react';
// import LoginImage from '../../../../assets/LoginImage.png';
// import AuthButton from '../../../components/AuthButton';
// import InputField from '../../../components/InputField';

// export default function LoginForm({ navigation } : any) {

//   const [loginWOtp, setLoginWOtp] = useState(false);

//   return (
//     <ScrollView className="flex-1">
//       <View className="w-full h-auto" style={{ borderBottomRightRadius: 60, borderBottomLeftRadius: 70, borderBottomEndRadius: 50 }} >
//         <View className="w-[100vw] h-auto">
//           <Image className="w-full h-[500px]" source={LoginImage} />
//         </View>
//       </View>
//       <View className='mx-auto pt-8 w-full flex flex-col items-center'>
//         <View className="w-[80%]">
//           <InputField pl="Enter Your Mobile Number" />
//           {!loginWOtp && <InputField pl="Enter Your Password" />}
//         </View>

//         <View className="flex-row justify-between w-[80%] mb-5">
//           {/* <Text className="text-black">Don't have an account?</Text> */}
//           <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
//             <Text className="text-defaultText">Or signup using {loginWOtp ? "Password" : "OTP"}</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => navigation.navigate('Otp')}>
//             <Text className="text-b-300 text-[#33A3FF] font-[500]">Forgot Password?</Text>
//           </TouchableOpacity>
//         </View>

//         <View className="w-[80%]">
//           <AuthButton btnLabel={loginWOtp ? "Continue" : "Login"} navTo="Otp" navigation={navigation} />
//         </View>
//         <View className="flex-row mt-2 justify-center">
//           <Text className="text-black">Don't have an account?</Text>
//           <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
//             <Text className="text-b-300 text-[#994ECC] font-[500] ml-1">Signup</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//       <View className={`w-[90%] mx-auto ${loginWOtp ? "mt-32" : "mt-16"}`}>
//         <Text className="text-center text-[12px] p-7 text-gray-400">By Continue To Login , You Accept Our Company's Term & Conditions And Privacy Policies</Text>
//       </View>
//     </ScrollView>
//   );
// }

// import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
// import React, { useState } from 'react';
// import LoginImage from '../../../../assets/LoginImage.png';
// import AuthButton from '../../../components/AuthButton';
// import InputField from '../../../components/InputField';
// import callApi from '../../../util/api'; // Adjust the import path as necessary

// export default function LoginForm({ navigation }) {
//   const [loginWOtp, setLoginWOtp] = useState(false);
//   const [form, setForm] = useState({
//     email: '',
//     password: '',
//   });

//   // Function to handle the login
//   const handleLogin = async () => {
//     const { email, password } = form;

//     // Basic validation
//     if (!email || (!loginWOtp && !password)) {
//       Alert.alert('Error', 'All fields are required!');
//       return;
//     }

//     try {
//       // Call the login API using makeApiRequest function
//       const result = await callApi('http://192.168.1.34:8005/api/auth/login', {
//         email,
//         password,
//       }, 'POST');

//       if (result.status === 200) {

//         Alert.alert('Success', 'User logged in successfully!');
//         // Navigate to OTP screen or the next screen as needed
//         navigation.navigate('Otp');
//       } else {
//         Alert.alert('Error', result.message || 'Something went wrong');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Failed to login. Please try again later.');
//     }
//   };

//   return (
//     <ScrollView className="flex-1">
//       <View className="w-full h-auto" style={{ borderBottomRightRadius: 60, borderBottomLeftRadius: 70, borderBottomEndRadius: 50 }} >
//         <View className="w-[100vw] h-auto">
//           <Image className="w-full h-[500px]" source={LoginImage} />
//         </View>
//       </View>
//       <View className='mx-auto pt-8 w-full flex flex-col items-center'>
//         <View className="w-[80%]">
//           <InputField
//             pl="Enter Your Mobile Number"
//             handleChange={(value) => setForm({ ...form, email: value })}
//             value={form.email}
//           />
//           {!loginWOtp && (
//             <InputField
//               pl="Enter Your Password"
//               handleChange={(value) => setForm({ ...form, password: value })}
//               secureTextEntry
//               value={form.password}
//             />
//           )}
//         </View>

//         <View className="flex-row justify-between w-[80%] mb-5">
//           <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
//             <Text className="text-defaultText">Or signup using {loginWOtp ? "Password" : "OTP"}</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => navigation.navigate('Otp')}>
//             <Text className="text-b-300 text-[#33A3FF] font-[500]">Forgot Password?</Text>
//           </TouchableOpacity>
//         </View>

//         <View className="w-[80%]">
//           <AuthButton btnLabel={loginWOtp ? "Continue" : "Login"} navTo="Otp" onPress={handleLogin} />
//         </View>
//         <View className="flex-row mt-2 justify-center">
//           <Text className="text-black">Don't have an account?</Text>
//           <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
//             <Text className="text-b-300 text-[#994ECC] font-[500] ml-1">Signup</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//       <View className={`w-[90%] mx-auto ${loginWOtp ? "mt-32" : "mt-16"}`}>
//         <Text className="text-center text-[12px] p-7 text-gray-400">By Continue To Login , You Accept Our Company's Term & Conditions And Privacy Policies</Text>
//       </View>
//     </ScrollView>
//   );
// }

// // /* COMMENTS BY AYUSH */
// // // MX is not auto in login form
// // // TnC lines should be at the bottom of the page
// // // give text color always to "text-defaultText"

import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
=======
import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
import LoginImage from '../../../../assets/LoginImage.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SInfo from "react-native-sensitive-info";

export default function LoginForm({navigation}: any) {
  const [loginWOtp, setLoginWOtp] = useState(false);
  const [form, setForm] = useState({email: '', password: ''});

  const handleLogin = async () => {
    console.log('login init');
    const {email, password} = form;
    console.log(email);
    console.log(password);
    if (!email || (!loginWOtp && !password)) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }
<<<<<<< HEAD
    console.log('fields checked');

    try {
      console.log('before callApi');
      const result = await callApi('/auth/login', {email, password}, 'POST');
      console.log('api called: ' + JSON.stringify(result));
      if (result.statusCode === 200) {
        console.log('200');
        // await AsyncStorage.setItem('refreshToken', result.data.refreshToken);
        // await AsyncStorage.setItem('accessToken', result.data.accessToken);
        // Alert.alert('Success', 'User logged in successfully!');

        if (!result.data.isEmailVerified) {
          // Call the sendEmailOtp function here if the email is not verified
          await callApi('/auth/send-email-otp', {email}, 'POST');
          navigation.navigate('Otp');
        } else {
          // navigation.navigate('HomeMatchPage');
          AsyncStorage.setItem('userData', result.data);
          console.log('after setItem');
          console.log(result);
=======
    console.log("fields checked")

    try {
      console.log("before callApi")
      const result = await callApi('/auth/login', { email, password }, 'POST');
      console.log("api called: " + JSON.stringify(result))
      if (result.statusCode === 200) {
        console.log("200");

        if (!result.data.isEmailVerified) {
          await callApi('/auth/send-email-otp', { email }, 'POST');
          navigation.navigate('Otp');
        } else {
          AsyncStorage.setItem('userData', JSON.stringify(result.data));

          console.log("after setItem")
          console.log(result);
          console.log(result);
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8

          navigation.navigate('HomeMatchPage');
        }
      } else {
<<<<<<< HEAD
        console.log(result.message);
        Alert.alert('Err', result.message || 'Something went wrong');
      }
    } catch (error) {
      console.log('error catched ' + error);
=======
        console.log(result.message)
        Alert.alert('Error', result.message || 'Something went wrong');
      }
    } catch (error) {
      console.log("error catched " + error)
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
      console.error(error);
      Alert.alert('Error', 'Failed to login. Please try again later.');
    }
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
          {!loginWOtp && (
            <InputField
              pl="Enter Your Password"
              handleChange={(value: any) => setForm({...form, password: value})}
              secureTextEntry
              value={form.password}
            />
          )}
        </View>
        <View className="flex-row justify-between w-[80%] mb-5">
          <TouchableOpacity onPress={() => setLoginWOtp(!loginWOtp)}>
            <Text className="text-defaultText">
              Or signup using {loginWOtp ? 'Password' : 'OTP'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Otp')}>
            <Text className="text-b-300 text-[#33A3FF] font-[500]">
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>
        <View className="w-[80%]">
          <AuthButton
            btnLabel={loginWOtp ? 'Continue' : 'Login'}
            navTo=""
            onPress={handleLogin}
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
