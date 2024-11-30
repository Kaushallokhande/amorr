import React from 'react';
import { View, Text, TextInput, ScrollView, Image, TouchableOpacity } from "react-native";
import ProgressBar from '../ProgressBar.tsx';
import defaultImage from '../../../assets/userIcon.jpeg';
const HumsafarCard = ({ name, age, location, description, image, taskProgress, em1, em2, em3 }) => {
  return (
    <View className="border-2 bg-white shadow-md rounded-2xl p-6 m-4"
    style={{ borderColor: '#CACACA' , backgroundColor: '#F3F3F3'}}>
            <View className="flex-row items-center">
              <Image
                source={image || defaultImage}
                className="h-12 w-12 rounded-full"
              />
              <View className="ml-4">
                <Text className="font-bold text-gray-800">{name} | {age}</Text>
                <Text className="text-sm text-gray-600">{location}</Text>
              </View>
            </View>
            <View className="flex flex-row">
                <View className="flex flex-col flex-[7.5]">
                    <Text className="text-sm text-gray-800 mt-4">
                      {description}
                    </Text>
                    <View className="flex-row mt-4">
                      <Text className="text-base mr-4">{em1}️</Text>
                      <Text className="text-base mr-4">{em2}</Text>
                      <Text className="text-base">{em3}</Text>
                    </View>
                </View>
                <View className="flex flex-col flex-[2.5] my-0">
                    <ProgressBar progress={taskProgress} />
                </View>
            </View>

          </View>
  );
};

export default HumsafarCard;