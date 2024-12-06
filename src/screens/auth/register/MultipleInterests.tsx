import { View, Text, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import InterestCapsule from '../../../components/InterestSection/InterestCapsule';
import { ScrollView } from 'react-native-gesture-handler';
import AuthButton from '../../../components/AuthButton';
import callApi from '../../../util/api';
import { getCurUser } from '../../../util/getUser';

export default function MultipleInterests({ navigation }: any) {

    const interests = [
        "🎨 Painting & Drawing",
        "🎮 Gaming",
        "🛼 Roller Skating",
        "🛠️ DIY Projects",
        "🌮 Art/Crafting",
        "🏀 Basketball",
        "🌱 Eco-Friendly Living",
        "💻 Tech & Web Design",
        "🎭 Plays",
        "🎸 Playing An Instrument",
        "🎮 Mobile Gaming",
        "📸 Photography",
        "🎬 Movie Buff",
        "🌿 Nature Walks",
        "🎤 Concerts",
        "🎧 Indie Music Lover",
        "🛹 Skateboarding",
        "📚 Book Lover",
        "🥾 Hiking",
        "🍳 Cooking",
        "🎉 Events",
        "🎨 Meme Creation",
        "🎶 Lo-Fi Beats",
        "🏅 Sports",
        "🍕 Foodie Adventures",
        "💪 Fitness",
        "🎥 Movies",
        "📅 Meeting",
        "✈️ Traveling",
        "🚴 Cycling",
        "🌴 Travel Enthusiast",
        "🎭 Cosplay",
        "🎨 Painting",
        "🏖️ Beach",
        "🎉 Parties",
        "🎤 Karaoke",
        "🧘‍♀️ Meditation",
        "🎸 Guitar Playing",
        "🎶 Music",
        "📺 TV",
        "📖 Reading"
    ];

    const [selectedInterest, setSelectedInterest] = useState([]);
    const [curUser, setCurUser] = useState<any>();

    useEffect(() => {
        const fetchCurUser = async () => {
            const user = await getCurUser();
            console.log("user:", user);
            setCurUser(user);
        };
        fetchCurUser();
    }, []);

    const handleSubmit = async () => {
        const userID = curUser?._id;
        const profileData = {
            userID,
            interests: selectedInterest,
        };

        try {
            const response = await callApi('/profile/update', profileData, 'POST');
            if (response.statusCode === 200) {
                Alert.alert("Success",'Profile updated successfully!');
                navigation.navigate('PromptAndAnswers');
            } else {
                Alert.alert("Error", `'Error updating profile:' ${response.message}`);
            }
        } catch (error) {
            console.error('Error in API call:', error);
        }
    };

    const handleNext = async () => {
        if (selectedInterest.length < 2) {
            Alert.alert("Error","Please select at least two interests.");
            return;
        }
        else {
            handleSubmit();
        }
    };


    return (
        <View className="h-full flex-1 py-[50px]">
            <View className="mt-[50px]">
                <Text
                    style={{ fontFamily: 'Satoshi' }}
                    className="text-[40px] font-bold text-center text-gray-800">
                    Know You Better
                </Text>
                <Text className="text-center text-defaultText mx-auto p-2 w-[70%]">
                    Please select two or more to proceed.
                </Text>
            </View>
            <ScrollView>
                <View className="w-[95%] flex flex-row justify-center flex-wrap mx-auto p-2">
                    {interests?.map((interest, index) => (
                        <InterestCapsule
                            key={index}
                            interest={interest}
                            selectedInterest={selectedInterest}
                            setSelectedInterest={setSelectedInterest}
                        />
                    ))}
                </View>
            </ScrollView>
            <View className="w-[95%] mx-auto p-4">
                <AuthButton btnLabel="Next" navTo="" onPress={handleNext} />
            </View>
        </View>
    );
}
