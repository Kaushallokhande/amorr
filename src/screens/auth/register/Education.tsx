import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import EducationImg from '../../../../assets/EducationImg.png';
import InputField from '../../../components/InputField';
import AuthButton from '../../../components/AuthButton';
import DropdownMenu from '../../../components/Dropdown';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Education({ navigation }: any) {

    const [selectedProfession, setSelectedProfession] = useState('');
    // const formData = { profession: selectedProfession };
    const [formData, setFormData] = useState({
        profession: '',
        userID: ''
    });
    // async function updateProfession() {
    //     return callApi('/profile/update', formData, 'POST');
    // }

    const handleSubmit = async () => {
        navigation.navigate('MainStack');
        const user = await AsyncStorage.getItem('userData');
        const parsedUser = user ? JSON.parse(user) : null;
        console.log(parsedUser, "parsedUser");
        if (parsedUser) {
            setFormData({ ...formData, profession: selectedProfession, userID: parsedUser._id });
        }
        try {
            const response = await callApi('/profile/update', formData, 'POST');
            console.log(response);
            if (response.statusCode === 200) {
                console.log("done")
            }
            return response;
        } catch (error) {
            console.error('Failed to update profession:', error);
            throw error;
        }
    };

    const onSelect = (item: string) => {
        setSelectedProfession(item);
    };


    return (
        <View className="flex-1 py-[50px]">
            <View className="p-5 py-[20px] m-7 mt-8 mx-auto">
                <Image source={EducationImg} />
            </View>
            <View className="">
                <Text
                    style={{ fontFamily: 'Satoshi' }}
                    className="text-[40px] font-bold text-center text-gray-800">
                    Tell Us About Your Profession
                </Text>
                <Text className="text-center text-defaultText ml-14 p-2 w-[70%]">
                    Share your professional background to complete your profile
                </Text>
            </View>
            <View className="h-[30vh] m-8 flex flex-col justify-between">
                <View className="flex flex-col z-20 gap-[20px] items-center mx-auto w-[95%]">
                    <DropdownMenu onSelect={onSelect} items={['School', 'Graduate', 'Post Graduate', 'Employed', 'Self-Employed', 'Other']} />
                </View>
                <View className="w-full absolute bottom-0">
                    <AuthButton btnLabel="Continue" navTo="" navigation={navigation} onPress={handleSubmit} />
                </View>
            </View>
        </View>
    )
}