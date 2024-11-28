import React from 'react';
import { View, Text, TextInput, ScrollView, Image, TouchableOpacity } from "react-native";
import testImage from '../../../assets/Female.png';
import CircleWithArrow from '../CircleWithArrow.tsx';

const InProgressCard = ({ item, name, currImage, description }) => {
  return (
      <View
        key={item}
        className="border-2 bg-white shadow-lg rounded-2xl p-4 w-64 mr-4 flex-col"
        style={{ borderColor: '#CACACA' , backgroundColor: '#F3F3F3'}}
        >
        <View className="flex flex-row">
            <Image
              source={currImage}
              className="h-10 w-10 rounded-full"
            />
            <Text className="text-base font-bold ml-3 p-1 text-gray-600">{name}</Text>
        </View>

        <View className="mt-8 mb-4 flex-1">
          <Text className="text-sm text-gray-600">Today's Task</Text>
          <Text className="text-base font-bold text-gray-800 mt-1"> {description} </Text>
        </View>
        <View className="flex items-end">
            <TouchableOpacity>
            <CircleWithArrow
                radius={25}
                arrowSize={25}
                backgroundColor={'#F5E0F7'}
                arrowColor={'#1D252C'}
              />
            </TouchableOpacity>
        </View>
      </View>
  );
};

export default InProgressCard;