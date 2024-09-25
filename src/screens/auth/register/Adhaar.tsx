import {
  Image,
  View,
  Text,
  TextInput,
  Button,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import AdhaarVerify from '../../../../assets/AdhaarVerify.png';
import LinearGradient from 'react-native-linear-gradient';

export default function Adhaar() {
  return (
    <View className="flex-1">
      <View className="p-5 m-7 mt-8 mx-auto">
        <Image source={AdhaarVerify} />
      </View>
      <View className="">
        <Text
          style={{ fontFamily: 'Satoshi' }}
          className="text-3xl font-bold text-center text-gray-800">
          Verify Your Aadhaar
        </Text>
        <Text className="text-center text-defaultText ml-14 p-2 w-[70%]">
          Verifying aadhar is madatory f using This Function of The App.
        </Text>
      </View>
      <View className="m-8 h-[45%] flex flex-col justify-between">
        <View className="flex flex-col gap-[20px] items-center">
          <TextInput
            className="border-b-2 placeholder:text-defaultText w-[90%]"
            keyboardType="Phone-pad"
            placeholder="Enter Your Aadhar Number">
          </TextInput>
          <Text className="text-center p-2 text-defaultText">Or</Text>
          <TouchableOpacity className="bg-[#D9D9D9] w-28 items-center rounded-3xl ">
            <Text className="text-center p-3 text-[#1877F2]">Verify Later</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="mt-20 ">
          <LinearGradient
            className="rounded-xl"
            colors={['#994ECC', '#5108C4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <Text className="p-3 text-2xl text-center text-[#FFFFFF]">Continue</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}


/* COMMENTS BY AYUSH  */
// text/placeholder colors everywhere are white
// you need to give text color always to "text-defaultText"
// Spelling of Continue is wrong