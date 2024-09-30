import { Text, TouchableOpacity } from 'react-native'
import React from 'react'

export default function InterestCapsule({ index, interest, setSelectedInterest, selectedInterest } : any) {

    const handlePress = () => {
        if (selectedInterest.includes(interest)) {
            setSelectedInterest(selectedInterest.filter((item: any) => item !== interest));
        } else {
            setSelectedInterest([...selectedInterest, interest]);
        }
    };

    return (
        <TouchableOpacity 
            key={index} 
            onPress={handlePress} 
            className={`${selectedInterest.includes(interest) ? "bg-blueText" : "text-blueText"} m-1 p-3 py-2 rounded-full border-[2px] border-blueText flex flex-row justify-between items-center`}
        >
            <Text className={`${selectedInterest.includes(interest) ? "text-white" : "text-blueText"}`}>
                {interest}
            </Text>
        </TouchableOpacity>
    );
}
