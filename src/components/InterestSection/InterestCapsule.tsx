import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function InterestCapsule({ index, data, setData, interest, setSelectedInterest, selectedInterest }: any) {

    const handlePress = () => {
        let updatedInterests;
        if (selectedInterest && selectedInterest.includes(interest)) {
            updatedInterests = selectedInterest.filter(item => item !== interest);
        } else {
            updatedInterests = [...selectedInterest, interest];
        }
        setSelectedInterest(updatedInterests);
    };

    return (
        <TouchableOpacity
            key={index}
            onPress={handlePress}
            className={`${selectedInterest.includes(interest) ? "bg-blueText" : "text-blueText"} m-1 p-3 py-1 rounded-full border-[2px] border-blueText flex flex-row justify-between items-center`}
        >
            <Text className={`${selectedInterest.includes(interest) ? "text-white" : "text-blueText"}`}>
                {interest}
            </Text>
        </TouchableOpacity>
    );
}
