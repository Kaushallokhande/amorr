import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
// import { Icon } from 'react-native-vector-icons/MaterialCommunityIcons';
import OtpHome from '../../../../assets/OtpHome.png'
import leftArrow from '../../../../assets/leftArrow.png'
import LinearGradient from 'react-native-linear-gradient';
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
            <View className='w-full px-6 h-full py-[60px] flex flex-col justify-between'>
                <TouchableOpacity className="absolute top-4 left-4">
                    {/* <Text className="text-5xl text-defaultText">{'<'}</Text> */}
                    {/* <Icon name="chevron-left" size={20} color="black" /> */}
                    <Image source={leftArrow} className='h-9 w-9' resizeMode='contain' />
                </TouchableOpacity>
                <View className='mx-auto'>
                    <Image source={OtpHome} className='' />
                </View>
                <View className="pb-[40px]">
                    <Text className='text-[35px] font-semibold text-center text-black'>OTP verification</Text>
                    <Text className='text-center text-blue-500 mt-2'>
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
                                autoFocus={index === activeInput}
                            />
                        ))}
                    </View>
                    <View className='flex flex-row justify-center mt-4'>
                        <Text className='flex flex-row justify-center mt-4 text-defaultText'>
                            Did't recieve The OTP?
                        </Text>
                        <TouchableOpacity>
                            <Text className='text-indigo-600 ml-2 mt-4'>
                                Resend OTP
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <TouchableOpacity
                    className="shadow"
                    style={{
                        shadowColor: '#7A00E640', // Replace with your color
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.8,
                        shadowRadius: 10,
                        elevation: 8,
                    }}
                    onPress={() => console.log('Register pressed')}>
                    <LinearGradient
                        className="rounded-xl"
                        colors={['#994ECC', '#5108C4']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}>
                        <Text className="p-3 text-xl text-center text-[#FFFFFF]">Submit</Text>
                    </LinearGradient>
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
