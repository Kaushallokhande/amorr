import { View, Text } from 'react-native'
import React, { useState } from 'react'
import InterestSection from '../../../components/InterestSection/InterestSection'
import { ScrollView } from 'react-native-gesture-handler'
import AuthButton from '../../../components/AuthButton'
import InterestCapsule from '../../../components/InterestSection/InterestCapsule'

export default function MultipleInterests({ navigation }: any) {

    const interestDemo = [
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
                    {interestDemo?.map((interest: any, index: any) => (
                        <InterestCapsule
                            index={index}
                            interest={interest}
                            setSelectedInterest={setSelectedInterest}
                            selectedInterest={selectedInterest}
                        />
                    ))}
                </View>
            </ScrollView>
            <View className="w-[95%] mx-auto p-4">
                <AuthButton btnLabel="Next" navTo="YourBestShots" navigation={navigation} />
            </View>
        </View>
    )
}