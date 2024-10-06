import React from 'react';
import {View, Text, Image} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';

export default function PhotoGallery({ph, pr, bgPr}) {
  //ph=Arrays of photo pr->Arrays of promts and answer and bgpr->background color of prompts and answer as it's different for recciver and sender
  return (
    <View className="mb-4 mx-3 p-2">
      <View className="">
        {ph && (
          <Image
            className=" w-[100%] h-96 mb-5  rounded-lg" // Adjust height as needed
            source={ph}
            style={{}}
            resizeMode="cover" // Cover the area
          />
        )}
      </View>
      <View className="">
        {pr && (
          <View className={`bg-[#F5E0F7] p-4  rounded-lg`}>
            <Text className="text-lg font-semibold text-gray-800">
              {pr.prompt}
            </Text>
            <Text className={`text-base text-gray-600`}>{pr.answer}</Text>
          </View>
        )}
      </View>
    </View>
  );
}
