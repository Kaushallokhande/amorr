import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import InterestSection from '../InterestSection/InterestSection';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import InterestCapsule from '../InterestSection/InterestCapsule';

export default function AdvancedFilter() {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedInterest, setSelectedInterest] = useState([]);

  const interestDemo = [
    {
      interestCategory: 'Smoking Habits',
      interests: [
        '🍺 Only when drinking',
        '🚬 Yes',
        '🚬 Occasionally',
        '🚭 I used to',
        '🚭 I’m trying to quit',
      ],
    },
    {
      interestCategory: 'Religion',
      interests: [
        '✝️ Christianity',
        '🕉️ Hinduism',
        '🕌 Islam',
        '🌟 Prefer Not To Say',
        '🚫 Atheist',
        '🌏 Other',
      ],
    },
    {
      interestCategory: 'Pet Preference',
      interests: [
        '😺 Yes, Cat',
        '🐶 Yes, Dog',
        '🐰 Yes, Other',
        '🦖 Yes, Exotic Pets',
        '🐾 Yes, Both',
        '🚫 No',
      ],
    },
    {
      interestCategory: 'Alcohol Consumption',
      interests: [
        '🍺 Social drinker',
        '🍸 Regular drinker',
        '🚫 No alcohol',
        '🍻 Occasionally',
        '🌟 Prefer Not to Say',
      ],
    },
  ];

  const handleCategoryPress = index => {
    setExpandedCategory(prevIndex => (prevIndex === index ? null : index));
  };

  return (
    <ScrollView className="flex-1 mb-44">
      <Text className="text-defaultText mb-2">
        What are your lifestyle preferences?
      </Text>
      <View className="bg-[#F5E0F7] rounded-lg p-3 rounded-xl">
        {interestDemo?.map((interest, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleCategoryPress(index)}
            className="bg-white m-1 w-[100%] rounded-2xl mx-auto"
          >
            <View className="py-2 text-defaultText flex flex-row w-full justify-between">
              <Text className="p-2 text-defaultText">{interest.interestCategory}</Text>
              <Icon
                name={`chevron-${expandedCategory === index ? 'down' : 'right'}`}
                color="black"
                size={25}
              />
            </View>
            {expandedCategory === index && (
              <View className="flex flex-row flex-wrap">
                {interest.interests?.map((interest, interestIndex) => (
                  <View key={interestIndex} className="pl-2">
                    <InterestCapsule
                      index={interestIndex}
                      interest={interest}
                      setSelectedInterest={setSelectedInterest}
                      selectedInterest={selectedInterest}
                    />
                  </View>
                ))}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <Text className="p-2 mt-4">
        <Text className="text-[#3B3535] font-bold font-[Aileron]">NOTE:</Text>{' '}
        <Text className="text-[#3B3535] opacity-40">
          The filters on this page are designed to refine your search for potential matches based on your preferences.
          Adjusting these settings will help personalize your experience and improve your profile visibility.
        </Text>
      </Text>
    </ScrollView>
  );
}
