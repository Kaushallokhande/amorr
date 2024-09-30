import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import EducationImg from '../../../../assets/EducationImg.png';
import InputField from '../../../components/InputField';
import AuthButton from '../../../components/AuthButton';
import DropdownMenu from '../../../components/Dropdown';

export default function Education({ navigation }: any) {


    const [adhaar, setAdhaar] = useState("8888999933337777");

    const handleInputChange = (value: any) => {
        setAdhaar(value);
    };

    const onSelect = (item: string) => {
        console.log(item);
    };

    return (
        <View>
            <View className="p-5 py-[60px] m-7 mt-8 mx-auto">
                <Image source={EducationImg} />
            </View>
            <View className="">
                <Text
                    style={{ fontFamily: 'Satoshi' }}
                    className="text-[40px] font-bold text-center text-gray-800">
                    Tell Us About Your Education
                </Text>
                <Text className="text-center text-defaultText ml-14 p-2 w-[70%]">
                    Share your educational background to complete your profile
                </Text>
            </View>
            <View className="m-8 h-[35%] flex flex-col justify-between">
                <View className="flex flex-col gap-[20px] items-center mx-auto w-[95%]">
                    <DropdownMenu onSelect={onSelect} items={['High School', 'Intermediate', 'Graduation', 'Post Graduation', 'Other']} />
                </View>
                <View className="w-full">
                    <AuthButton btnLabel="Continue" navTo="KnowYouBetter" navigation={navigation} /> 
                </View>
            </View>
        </View>
    )
}