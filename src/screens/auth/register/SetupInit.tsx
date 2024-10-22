import { View, Text, Image,ScrollView, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import profileSetupImg from '../../../../assets/profileSetup.png';
import LinearGradient from 'react-native-linear-gradient';
import AuthButton from '../../../components/AuthButton';

export default function SetupInit({ navigation } : any) {
    return (
        <View className="flex-1 ">
            <Image className="w-full h-[500px] top-1/4 m-auto absolute" source={profileSetupImg} />
            <View className="p-5 py-[60px] flex flex-col h-full justify-between mx-auto">
                <View className="mt-[100px]">
                    <Text className='text-[45px]  font-semibold text-center text-black'>Let's Set Up Your Profile</Text>
                    <Text className='text-center text-defaultText mt-2'>
                        Get ready to personalize your experience. Follow the steps to complete your profile setup
                    </Text>
                </View>
                <View className="">
                    <AuthButton btnLabel="Continue" navTo="Preferences" navigation={navigation} />
                </View>
            </View>
        </View>
    );
}