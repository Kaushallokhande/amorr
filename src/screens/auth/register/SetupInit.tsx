import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import profileSetupImg from '../../../../assets/profileSetup.png';
import LinearGradient from 'react-native-linear-gradient';

export default function SetupInit({ navigation }) {
    return (
        <View className="flex-1">
            <Image className="w-full h-[500px] top-1/4 m-auto absolute" source={profileSetupImg} />
            <View className="p-5 py-[60px] pt-1/2 flex flex-col h-full justify-between mt-8 mx-auto">
                <View className="mt-[100px]">
                    <Text className='text-[45px] font-semibold text-center text-black'>Let's Set Up Your Profile</Text>
                    <Text className='text-center text-defaultText mt-2'>
                        Get ready to personalize your experience. Follow the steps to complete your profile setup
                    </Text>
                </View>
                <TouchableOpacity
                    className="shadow m-5"
                    style={{
                        shadowColor: '#7A00E640', // Replace with your color
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.8,
                        shadowRadius: 10,
                        elevation: 8,
                    }}
                    onPress={() => console.log('Age nahi banaya hehe!')}>
                    <LinearGradient
                        className="rounded-xl"
                        colors={['#994ECC', '#5108C4']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}>
                        <Text className="p-3 text-xl text-center text-[#FFFFFF]">Continue</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
}