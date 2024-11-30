// import React, {useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   Alert,
// } from 'react-native';
// import OtpHome from '../../../../assets/OtpHome.png';
// import leftArrow from '../../../../assets/leftArrow.png';
// import AuthButton from '../../../components/AuthButton';
// import callApi from '../../../util/api'; // Adjust the import path as needed
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {getCurUser} from '../../../util/getUser';

// const Otp = ({navigation}: any) => {
//   const [otp, setOtp] = useState(['', '', '', '']);
//   const [activeInput, setActiveInput] = useState(0);
//   const [curUser, setCurUser] = useState();
//   const [email, setEmail] = useState('ayushcodes2384@gmail.com');

//   useEffect(() => {
//     const getEmail = async () => {
//       const user = await getCurUser();
//       setCurUser(user);
//       setEmail(user?.email);
//     };
//     getEmail();
//     console.log('ASYNCSTORAGE USER: ' + curUser);
//   });

//   const handleOtpChange = (value: any, index: any) => {
//     let otpArray = [...otp];
//     otpArray[index] = value;
//     setOtp(otpArray);
//     if (value && index < otp.length - 1) {
//       setActiveInput(index + 1);
//     }
//   };

//   const handleKeyPress = (e: any, index: any) => {
//     if (e.nativeEvent.key === 'Backspace' && otp[index] === '') {
//       if (index > 0) {
//         setActiveInput(index - 1);
//       }
//     }
//   };

//   const handleFocus = (index: any) => {
//     setActiveInput(index);
//   };

//   const verifyOtp = async () => {
//     const otpValue = otp.join(''); // Combine OTP digits into a single string
//     const payload = {
//       email: email, // Assuming moNo is the email in this context
//       otp: otpValue,
//     };

//     try {
//       const response = await callApi('/auth/verify-email-otp', payload, 'POST');

//       if (response.status === 200) {
//         Alert.alert('Success', 'Email verified successfully');
//         navigation.navigate('SetupInit'); // Navigate to the next screen
//       } else {
//         Alert.alert('Error', response.message || 'Something went wrong');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Failed to verify OTP. Please try again later.');
//     }
//   };

//   return (
//     <View className="flex-1 items-center justify-center">
//       <View className="w-full px-6 h-full py-[60px] flex flex-col justify-between">
//         <TouchableOpacity
//           className="absolute top-4 left-4"
//           onPress={() => navigation.goBack()}>
//           <Image source={leftArrow} className="h-9 w-9" resizeMode="contain" />
//         </TouchableOpacity>
//         <View className="mx-auto">
//           <Image source={OtpHome} className="" />
//         </View>
//         <View className="pb-[40px]">
//           <Text className="text-[35px] font-semibold text-center text-black">
//             OTP verification
//           </Text>
//           <Text className="text-center text-blue-500 mt-2">
//             Enter The OTP Sent on{' '}
//             <Text className="font-semibold">
//               {email?.slice(0, 3)}*****{email?.slice(-3)}
//             </Text>
//           </Text>
//           <TouchableOpacity>
//             <Text className="text-indigo-600 text-center underline">
//               Edit Number
//             </Text>
//           </TouchableOpacity>
//           <View className="flex flex-row justify-center mt-8 space-x-4">
//             {otp.map((digit, index) => (
//               <TextInput
//                 key={index}
//                 value={digit}
//                 onChangeText={value => handleOtpChange(value, index)}
//                 keyboardType="numeric"
//                 maxLength={1}
//                 className="w-12 h-12 text-center border border-inputBg2 text-xl rounded-xl bg-inputBg2"
//                 onKeyPress={e => handleKeyPress(e, index)}
//                 onFocus={() => handleFocus(index)}
//                 autoFocus={index === activeInput}
//               />
//             ))}
//           </View>
//           <View className="flex flex-row justify-center mt-4">
//             <Text className="flex flex-row justify-center mt-4 text-defaultText">
//               Didn't receive The OTP?
//             </Text>
//             <TouchableOpacity>
//               <Text className="text-indigo-600 ml-2 mt-4">Resend OTP</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//         <View className="">
//           <AuthButton btnLabel="Verify" onPress={verifyOtp} navTo="" />
//         </View>
//       </View>
//     </View>
//   );
// };

// export default Otp;




// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   Alert,
// } from 'react-native';
// import OtpHome from '../../../../assets/OtpHome.png';
// import leftArrow from '../../../../assets/leftArrow.png';
// import AuthButton from '../../../components/AuthButton';
// import callApi from '../../../util/api'; // Adjust the import path as needed
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { getCurUser } from '../../../util/getUser';

// const Otp = ({ navigation }: any) => {
//   const [otp, setOtp] = useState(['', '', '', '']);
//   const [activeInput, setActiveInput] = useState(0);
//   const [curUser, setCurUser] = useState();
//   const [email, setEmail] = useState('ayushcodes2384@gmail.com');

//   useEffect(() => {
//     const getEmail = async () => {
//       const user = await getCurUser();
//       setCurUser(user);
//       setEmail(user?.email);
//       sendOtp(user?.email); // Send OTP when the component loads
//     };
//     getEmail();
//   }, []);

//   useEffect(() => {
//     sendOtp(email);
//   },[]);

//   const sendOtp = async (userEmail: any) => {
//     try {
//       const response = await callApi('/auth/send-email-otp', { email: userEmail }, 'POST');
//       if (response.status === 200) {
//         console.log('OTP sent successfully');
//         Alert.alert('Success', 'OTP sent successfully');
//       } else {
//         Alert.alert('Error', response.message || 'Failed to send OTP');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Failed to send OTP. Please try again later.');
//     }
//   };

//   const resendOtp = () => {
//     sendOtp(email);
//   };

//   const handleOtpChange = (value: any, index: any) => {
//     let otpArray = [...otp];
//     otpArray[index] = value;
//     setOtp(otpArray);
//     if (value && index < otp.length - 1) {
//       setActiveInput(index + 1);
//     }
//   };

//   const handleKeyPress = (e: any, index: any) => {
//     if (e.nativeEvent.key === 'Backspace' && otp[index] === '') {
//       if (index > 0) {
//         setActiveInput(index - 1);
//       }
//     }
//   };

//   const handleFocus = (index: any) => {
//     setActiveInput(index);
//   };

//   const verifyOtp = async () => {
//     const otpValue = otp.join('');
//     const payload = {
//       email: email,
//       otp: otpValue,
//     };

//     try {
//       const response = await callApi('/auth/verify-email-otp', payload, 'POST');

//       if (response.status === 200) {
//         Alert.alert('Success', 'Email verified successfully');
//         navigation.navigate('SetupInit'); // Navigate to the next screen
//       } else {
//         Alert.alert('Error', response.message || 'Something went wrong');
//       }
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Failed to verify OTP. Please try again later.');
//     }
//   };

//   return (
//     <View className="flex-1 items-center justify-center">
//       <View className="w-full px-6 h-full py-[60px] flex flex-col justify-between">
//         <TouchableOpacity
//           className="absolute top-4 left-4"
//           onPress={() => navigation.goBack()}>
//           <Image source={leftArrow} className="h-9 w-9" resizeMode="contain" />
//         </TouchableOpacity>
//         <View className="mx-auto">
//           <Image source={OtpHome} className="" />
//         </View>
//         <View className="pb-[40px]">
//           <Text className="text-[35px] font-semibold text-center text-black">
//             OTP Verification
//           </Text>
//           <Text className="text-center text-blue-500 mt-2">
//             Enter The OTP Sent on{' '}
//             <Text className="font-semibold">
//               {email?.slice(0, 3)}*****{email?.slice(-3)}
//             </Text>
//           </Text>
//           <TouchableOpacity>
//             <Text className="text-indigo-600 text-center underline">
//               Edit Email
//             </Text>
//           </TouchableOpacity>
//           <View className="flex flex-row justify-center mt-8 space-x-4">
//             {otp.map((digit, index) => (
//               <TextInput
//                 key={index}
//                 value={digit}
//                 onChangeText={(value) => handleOtpChange(value, index)}
//                 keyboardType="numeric"
//                 maxLength={1}
//                 className="w-12 h-12 text-center border border-inputBg2 text-xl rounded-xl bg-inputBg2"
//                 onKeyPress={(e) => handleKeyPress(e, index)}
//                 onFocus={() => handleFocus(index)}
//                 autoFocus={index === activeInput}
//               />
//             ))}
//           </View>
//           <View className="flex flex-row justify-center mt-4">
//             <Text className="flex flex-row justify-center mt-4 text-defaultText">
//               Didn't receive the OTP?
//             </Text>
//             <TouchableOpacity onPress={resendOtp}>
//               <Text className="text-indigo-600 ml-2 mt-4">Resend OTP</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//         <View className="">
//           <AuthButton btnLabel="Verify" onPress={verifyOtp} navTo="" />
//         </View>
//       </View>
//     </View>
//   );
// };

// export default Otp;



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
import callApi from '../../../util/api'; // Adjust the import path as needed
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCurUser } from '../../../util/getUser';

const Otp = ({ navigation }: any) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [activeInput, setActiveInput] = useState(0);
  const [curUser, setCurUser] = useState();
  const [email, setEmail] = useState('');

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
      const response = await callApi('/auth/send-email-otp', { email: userEmail }, 'POST');
      if (response.status === 200) {
        console.log('OTP sent successfully');
      } else {
        Alert.alert('Error', response.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to send OTP. Please try again later.');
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
      if (response.status === 200) {
        navigation.navigate('SetupInit');
        Alert.alert('Success', 'Email verified successfully');
      } else {
        Alert.alert('Error', response.message || 'Something went wrong');
      }
    } catch (error) {
      console.error(error);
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
              {email?.slice(0, 3)}*****{email?.slice(-3)}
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
                onChangeText={(value) => handleOtpChange(value, index)}
                keyboardType="numeric"
                maxLength={1}
                className="w-12 h-12 text-center border border-inputBg2 text-xl rounded-xl bg-inputBg2"
                onKeyPress={(e) => handleKeyPress(e, index)}
                onFocus={() => handleFocus(index)}
                autoFocus={index === activeInput}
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
          <AuthButton btnLabel="Verify" onPress={verifyOtp} navTo="" />
        </View>
      </View>
    </View>
  );
};

export default Otp;
