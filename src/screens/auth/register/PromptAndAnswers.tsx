import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, Alert } from 'react-native';
import AuthButton from '../../../components/AuthButton';
import PromptTextarea from '../../../components/PromptTextarea';
import callApi from '../../../util/api';
import { getCurUser } from '../../../util/getUser';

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

    const [answers, setAnswers] = useState(
        prompts.map(prompt => ({ prompt, ans: '' }))
    );
    const [curUser, setCurUser] = useState<any>();

    useEffect(() => {
        const getUser = async () => {
            const user = await getCurUser();
            setCurUser(user);
        };
        getUser();
    }, []);

    const handleAnswerChange = (index: any, newAnswer: any) => {
        const updatedAnswers = [...answers];
        updatedAnswers[index].ans = newAnswer;
        setAnswers(updatedAnswers);
    };

    const handleNext = async () => {
        const filledAnswers = answers.filter(({ ans }) => ans.trim() !== '');
        if (filledAnswers.length < 1) {
            Alert.alert('Validation Error', 'Please answer atleast one prompts.');
            return;
        }

        try {
            const payload = { userID: curUser?._id, promptsAnswers: filledAnswers };
            const response = await callApi('/profile/update', payload, 'POST');
            if (response.statusCode === 200) {
                Alert.alert('Success', 'Profile updated successfully.');
                navigation.navigate('MainStack');
            } else {
                Alert.alert('Error', response.message || 'Failed to update profile.');
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            Alert.alert('Error', 'Failed to update profile.');
        }
    };

    return (
        <ScrollView className="h-full flex-1 py-[50px]">
            <View className="w-full h-auto pb-[70px]">
                <View className="mb-[20px]">
                    <Text style={{ fontFamily: 'Satoshi' }} className="text-[40px] font-bold text-center text-gray-800">
                        Select a prompt
                    </Text>
                    <Text className="text-center text-defaultText mx-auto p-2 w-[70%]">
                        Please select atleast one and upto three to proceed.
                    </Text>
                </View>
                <ScrollView>
                    <View className="w-[95%] flex flex-row justify-center flex-wrap mx-auto p-2">
                        {prompts.map((prompt, index) => (
                            <PromptTextarea
                                key={index}
                                prompt={prompt}
                                onChange={(newAnswer: any) => handleAnswerChange(index, newAnswer)}
                            />
                        ))}
                    </View>
                </ScrollView>
                <View className="w-[95%] mx-auto p-4">
                    <AuthButton btnLabel="Next" navTo="" onPress={handleNext} />
                </View>
            </View>
        </ScrollView>
    );
}
