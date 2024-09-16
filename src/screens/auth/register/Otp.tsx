import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from 'react-native-vector-icons';
import OtpHome from '../../../../assets/OtpHome.png'

const Otp = () => {
    const [Otp, setOtp] = useState(['', '', '', '']);
    const [activeInput, setActiveInput] = useState(0);
    const handleOtpChange = (value, index) => {
        let otpArray = [...Otp];
        otpArray[index] = value;
        setOtp(otpArray);
        if (value && index < Otp.length - 1) {
            setActiveInput(index + 1);
        }
    }
    const KeyPress = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && Otp[index] === '') {
            if (index > 0) {
                setActiveInput(index - 1);
            }
        }
    }
    const Focus = (index) => {
        setActiveInput(index);
    }

    return <View className='flex-1 items-center justify-center bg-white'>
        <View className='w-full px-6 '>
            <View className='w-40 h-72 m-8 mt-16'>
                <Image source={OtpHome} className='' />
            </View>
            <Text className='text-2xl font-semibold text-center text-black'>OTP verification</Text>
            <Text className='text-center text-gray-500 mt-2'>
                Enter The OTP Sent on <Text className='font-semibold'>324234234</Text>
            </Text>
            <TouchableOpacity>
                <Text className="text-indigo-600 text-center underline">Edit Number</Text>
            </TouchableOpacity>
            <View className="flex flex-row justify-center mt-8 space-x-4">
                {Otp.map((digit, index) => (
                    <TextInput key={index} value={digit} onChangeText={(value) => handleOtpChange(value, index)}
                        keyboardType='numeric' maxLength={1}
                        className="w-12 h-12 text-center border  border-gray-400 text-xl"
                        onKeyPress={(e) => KeyPress(e, index)}
                        onFocus={() => Focus(index)}
                        autoFocus={index === activeInput} />
                ))}
            </View>
            <View className='flex flex-row justify-center mt-4'>
                <Text className='flex flex-row justify-center mt-4'>
                    Did't
                    recieve The OTP?
                </Text>
                <TouchableOpacity>
                    <Text className='text-indigo-600 ml-2 mt-4'>
                        Resend OTP
                    </Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity className="bg-purple-600 mt-8 py-3 rounded-lg w-full">
                <Text className="text-center text-white text-lg font-semibold">Verify</Text>
            </TouchableOpacity>
        </View>
    </View>;
};
export default Otp;
