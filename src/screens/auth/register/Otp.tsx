import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from 'react-native-vector-icons';
import OtpHome from '../../../../assets/OtpHome.png'

const Otp = () => {
    const [Otp, setOtp] = useState(['', '', '', '']);
    const [activeInput, setActiveInput] = useState<number>(0);
    const handleOtpChange = (value: any, index: any) => {
        let otpArray = [...Otp];
        otpArray[index] = value;
        setOtp(otpArray);
        if (value && index < Otp.length - 1) {
            setActiveInput(index + 1);
        }
    }
    const KeyPress = (e: any, index: any) => {
        if (e.nativeEvent.key === 'Backspace' && Otp[index] === '') {
            if (index > 0) {
                setActiveInput(index - 1);
            }
        }
    }
    const Focus = (index: any) => {
        setActiveInput(index);
    }

    const [moNo, setMoNo] = useState('8303996674');

    return (
        <View className='flex-1 items-center justify-center'>
            <View className='w-full px-6 '>
                <View className='w-40 h-72 m-8 mt-16'>
                    <Image source={OtpHome} className='' />
                </View>
                <Text className='text-2xl font-semibold text-center text-black'>OTP verification</Text>
                <Text className='text-center text-gray-500 mt-2'>
                    Enter The OTP Sent on <Text className='font-semibold'>{moNo.slice(0, 3)}*****{moNo.slice(8, 10)}</Text>
                </Text>
                <TouchableOpacity>
                    <Text className="text-indigo-600 text-center underline">Edit Number</Text>
                </TouchableOpacity>
                <View className="flex flex-row justify-center mt-8 space-x-4">
                    {Otp.map((digit: any, index: any) => (
                        <TextInput key={index} value={digit} onChangeText={(value) => handleOtpChange(value, index)}
                            keyboardType='numeric' maxLength={1}
                            className="w-12 h-12 text-center border  border-inputBg2 text-xl rounded-xl bg-inputBg2"
                            onKeyPress={(e) => KeyPress(e, index)}
                            onFocus={() => Focus(index)}
                            autoFocus={index === activeInput} />
                    ))}
                </View>
                <View className='flex flex-row justify-center mt-4'>
                    <Text className='flex flex-row justify-center mt-4'>
                        Did't recieve The OTP?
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
        </View>
    );
};
export default Otp;

/* COMMENTS BY AYUSH */
// color of "Did't recieve The OTP?" shouldn't be white
// verify button should be at the bottom
// color of "Enter The OTP Sent on 324234234" should be blue as in website (text-blueText)
// hide half of the phone number as I did here above
// Edit icon besides "Edit Number"
// Input box style is diff from figma UI
