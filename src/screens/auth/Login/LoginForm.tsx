import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import LoginImage from '../../../../assets/LoginImage.png';
import LinearGradient from 'react-native-linear-gradient';

export default function LoginForm({ navigation }) {
  return (
    <View className="flex-1">
      <View className="w-full h-auto" style={{ borderBottomRightRadius: 60, borderBottomLeftRadius: 70, borderBottomEndRadius: 50 }} >
        <View className="w-[100vw] h-auto">
          <Image className="w-full h-[500px]" source={LoginImage} />
        </View>
      </View>
      <View className='mx-auto w-full flex flex-col items-center'>
        <TextInput
          placeholder="Enter Your Mobile Number"
          className="bg-gray-200 text-black mt-16 justify-center px-4 py-3 rounded-lg mb-4 w-[80%]"
          keyboardType="phone-pad"
        />
        <LinearGradient
          className="rounded-xl w-[80%] p-3 flex justify-center items-center"
          colors={['#994ECC', '#5108C4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}>
          <TouchableOpacity className="rounded-lg w-[80%]">
            <Text className="text-white font-bold text-2xl text-center">Login</Text>
          </TouchableOpacity>
        </LinearGradient>
        <View className="flex-row mt-5 justify-center">
          <Text className="text-black">Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text className="text-b-300 text-blue-300 text-xl font-bold ml-2">Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className="w-[90%] mx-auto">
        <Text className="text-center text-[12px] p-5 text-gray-400">By Continue To Login , You Accept Our Company's Term & Conditions And Privacy Policies</Text>
      </View>
    </View>
  );
}


/* COMMENTS BY AYUSH */
// MX is not auto in login form
// TnC lines should be at the bottom of the page
// give text color always to "text-defaultText"