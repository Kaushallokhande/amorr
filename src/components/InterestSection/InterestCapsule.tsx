import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function InterestCapsule({
    interest,
    selectedInterest,
    setSelectedInterest
}: any) {

    // Check if this interest is already selected
    const isSelected = selectedInterest.includes(interest);

    // Toggle selection of the interest
    const handlePress = () => {
        if (isSelected) {
            // If already selected, remove from the selected list
            setSelectedInterest(prevState => prevState.filter(item => item !== interest));
        } else {
            // If not selected, add to the selected list
            setSelectedInterest(prevState => [...prevState, interest]);
        }
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            style={{
                backgroundColor: isSelected ? '#651BC7' : 'transparent', // 'bg-blueText' equivalent
                borderColor: '#651BC7', // 'border-blueText' equivalent
                borderWidth: 2,
                paddingHorizontal: 12,
                paddingVertical: 6,
                marginHorizontal: 4,
                marginVertical: 6,
                borderRadius: 50,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
            <Text
                style={{
                    color: isSelected ? 'white' : '#651BC7', // 'text-white' and 'text-blueText' equivalent
                    fontFamily: 'Satoshi', // Optional font family
                }}>
                {interest}
            </Text>
        </TouchableOpacity>
    );
}
