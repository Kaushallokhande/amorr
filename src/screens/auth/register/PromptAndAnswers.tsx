import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import AuthButton from '../../../components/AuthButton';
import PromptTextarea from '../../../components/PromptTextarea';

export default function PromptAndAnswers({ navigation }: any) {
    const prompts = [
        "Favorite Way To Spend A Weekend?",
        "What's A Small Thing That Makes Your Day Better?",
        "The Best Part Of A First Date?",
        "What's Your Go-To Comfort Food?",
        "One Hobby I Could Never Give Up Is...",
        "If I Could Live Anywhere In The World, I'd Choose...",
        "My Friends Would Describe Me As...",
        "I'm Most Passionate About...",
    ];

    return (
        <ScrollView className="h-full flex-1 py-[50px]">
            <View className="w-full h-auto pb-[70px]">
                <View className="mb-[20px]">
                    <Text style={{ fontFamily: 'Satoshi' }} className="text-[40px] font-bold text-center text-gray-800">
                        Select a prompt
                    </Text>
                    <Text className="text-center text-defaultText mx-auto p-2 w-[70%]">
                        Please select two or more to proceed.
                    </Text>
                </View>
                <ScrollView>
                    <View className="w-[95%] flex flex-row justify-center flex-wrap mx-auto p-2">
                        {prompts.map((prompt, index) => (
                            <PromptTextarea key={index} prompt={prompt} />
                        ))}
                    </View>
                </ScrollView>
                <View className="w-[95%] mx-auto p-4">
                    <AuthButton btnLabel="Next" navTo="MultipleInterests" navigation={navigation} />
                </View>
            </View>
        </ScrollView>
    );
}
