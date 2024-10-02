import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import Emoji from 'react-native-emoji';

const RelationShipPreferences = ({
  SelectRelationShipPreference,
  setSelectRelationShipPreference,
}: Any) => {
  const choices = [
    {emoji: '❤️', label: 'Life Long partner'},
    {emoji: '💍', label: 'long term relationship'},
    {emoji: '⏳', label: 'Short term relationship'},
    {emoji: '🤝', label: 'friship & connection'},
    {emoji: '👀', label: 'Situationship', bgColor: 'bg-purple-500'},
    {emoji: '🍹', label: 'Something Casual'},
  ];

  return (
    <View className="flex-wrap flex-row ml-2 mr-2 justify-center items-center">
      {choices.map((choice, index) => (
        <TouchableOpacity
          onPress={() => {
            // Toggle selection: deselect if the user presses the same box again
            setSelectRelationShipPreference(
              SelectRelationShipPreference === choice.label ? '' : choice.label,
            );
          }}
          key={index}
          className={`justify-center items-center p-4 border border-purple-500 m-[5] rounded-lg bg-white `}
          style={{
            height: 120,
            width: 100,
            backgroundColor:
              SelectRelationShipPreference === choice.label
                ? 'violet'
                : 'white',
          }}>
          <Text style={{fontSize: 35}}>
            {' '}
            {/* Adjust the size here */}
            {choice.emoji}
          </Text>
          <Text className="text-black mt-2">{choice.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default RelationShipPreferences;
