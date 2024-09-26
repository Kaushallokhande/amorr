import {
  Image,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import AdhaarVerify from '../../../../assets/AdhaarVerify.png';
import AuthButton from '../../../components/AuthButton';
import InputField from '../../../components/InputField';

export default function Adhaar({ navigation }: any) {

  const [adhaar, setAdhaar] = useState("8888999933337777");

  const handleInputChange = (value: any) => {
    setAdhaar(value);
  };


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
          Verifying aadhar is madatory for using certain features of Amorr.
        </Text>
      </View>
      <View className="m-8 h-[45%] flex flex-col justify-between">
        <View className="flex flex-col gap-[20px] items-center">
          {/* <TextInput
            className="border-b-2 placeholder:text-defaultText w-[90%]"
            keyboardType="Phone-pad"
            placeholder="Enter Your Aadhar Number">
          </TextInput> */}
          <View className="w-full">
            <InputField pl="Enter Your Aadhar Number" handleChange={handleInputChange} />
          </View>
          <Text className="text-center p-2 text-defaultText">Or</Text>
          <TouchableOpacity className="bg-[#D9D9D9] w-28 items-center rounded-3xl ">
            <Text className="text-center p-3 text-[#1877F2]" onPress={() => navigation.navigate('SetupInit')}>Verify Later</Text>
          </TouchableOpacity>
        </View>
        <View className="">
          <AuthButton btnLabel="Continue" navTo="Otp" navigation={navigation} />
        </View>
      </View>
    </View>
  );
}


/* COMMENTS BY AYUSH  */
// text/placeholder colors everywhere are white
// you need to give text color always to "text-defaultText"
// Spelling of Continue is wrong