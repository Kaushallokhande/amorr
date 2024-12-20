import { Text, TouchableOpacity } from 'react-native';
import React from 'react';

export default function InterestCapsule({ 
    index, 
    interest, 
    setSelectedInterest, 
    selectedInterest 
}: any) {
    const handlePress = () => {
        setSelectedInterest(interest);
    };

    return (
        <TouchableOpacity
            key={index}
            onPress={handlePress}
            className={`${
                selectedInterest === interest ? "bg-blueText" : "text-blueText"
            } m-1 p-3 py-1 rounded-full border-[2px] border-blueText flex flex-row justify-between items-center`}
        >
            <Text
                className={`${
                    selectedInterest === interest ? "text-white" : "text-blueText"
                }`}
            >
                {interest}
            </Text>
        </TouchableOpacity>
    );
}