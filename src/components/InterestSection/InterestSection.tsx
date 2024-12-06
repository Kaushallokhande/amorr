import React from 'react';
import { View, Text } from 'react-native';
import InterestCapsule from './InterestCapsule2';

export default function InterestSection({ interestCategory, interests, onSelect, selectedInterest }: any) {
    return (
        <View className="py-7 border-b w-[90%] mx-auto">
            {/* Category Header */}
            <Text className="text-xl p-3 text-defaultText">{interestCategory}</Text>

            {/* Capsule Grid */}
            <View className="flex flex-row flex-wrap">
                {interests?.map((interest: string, index: number) => (
                    <InterestCapsule
                        key={index}
                        index={index}
                        interest={interest}
                        selectedInterest={selectedInterest}
                        setSelectedInterest={onSelect}
                    />
                ))}
            </View>
        </View>
    );
}
