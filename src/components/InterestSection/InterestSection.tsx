import { View, Text } from 'react-native'
import React, { useState } from 'react'
import InterestCapsule from './InterestCapsule'

export default function InterestSection({ interestCategory, interests, index }: any) {

    const [selectedInterest, setSelectedInterest] = useState([]);

    return (
        <View className="py-7 border-b w-[90%] mx-auto" key={index}>
            <Text className="text-xl p-3 text-defaultText">{interestCategory}</Text>
            <View className="flex flex-row flex-wrap">
                {interests.map((interest: any, index: any) => (
                    <InterestCapsule
                        index={index}
                        interest={interest}
                        setSelectedInterest={setSelectedInterest}
                        selectedInterest={selectedInterest}
                    />
                ))}
            </View>
        </View>
    )
}