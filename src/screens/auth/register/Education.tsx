import { View, Text, Image, TouchableOpacity, ScrollView, Alert } from 'react-native'
import React, { useState } from 'react'
import EducationImg from '../../../../assets/EducationImg.png';
import AuthButton from '../../../components/AuthButton';
import DropdownMenu from '../../../components/Dropdown';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useToast } from "react-native-toast-notifications";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function Education({ navigation }: any) {

    const [selectedProfession, setSelectedProfession] = useState('');
    const toast = useToast();
    const [formData, setFormData] = useState({
        profession: '',
        userID: ''
    });

    const handleSubmit = async () => {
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
                navigation.navigate('KnowYouBetter');
                console.log("done")
            }
            else{
                toast.show('Could not update profile', {
                    type: "danger",
                    placement: "bottom",
                    duration: 2000,
                    offset: 30,
                    animationType: "slide-in",
                  });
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
        <View className="flex-1 h-full justify-between">
            
            <View 
                style={{padding: hp('4%')}}
                className="gap-[10px] items-center justify-center flex-col">
                <View className="p-5 py-[50px] m-7 mt-8 items-center">
                    <Image source={EducationImg} />
                </View>
                <Text
                    style={{ fontFamily: 'Satoshi', fontSize: rf(3.2) }}
                    className="font-bold text-center text-gray-800">
                    Tell Us About Your Profession
                </Text>
                <Text 
                    style={{ fontSize: rf(1.8) }}
                    className="text-center text-defaultText ml-14 p-2 w-[70%]">
                    Share your professional background to complete your profile
                </Text>
                <View className="flex flex-col z-20 items-center w-[95%]">
                    <DropdownMenu setSelectedProfession={setSelectedProfession} onSelect={onSelect} items={['School', 'Graduate', 'Post Graduate', 'Employed', 'Self-Employed', 'Other']} />
                </View>
            </View>
            <View className="m-8 flex flex-col justify-between">
                <View className="w-full absolute bottom-0 p-[10px]">
                    <AuthButton btnLabel="Continue" navTo="" navigation={navigation} onPress={handleSubmit} />
                </View>
            </View>
        </View>
    )
}
