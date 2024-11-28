import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import userIcon from '../../../assets/userIcon.jpeg';
import activityIcon from '../../../assets/activityBtn.png';
import filterIcon from '../../../assets/filterBtn.png';
import { useNavigation } from '@react-navigation/native';

export default function TopBar({ profileImg }: any) {
  const Navigation = useNavigation();
  return (
    <View className="z-[4] w-full p-5 py-3 flex-row items-center">
      <View className="w-[30%]">
        <TouchableOpacity
          className=""
          onPress={() => Navigation.navigate('PersonalProfile')}>
          <Image
            className="h-[60px] w-[60px] rounded-full object-contain"
            source={profileImg || userIcon}
          />
        </TouchableOpacity>
      </View>
      <View className="flex-1 flex-row items-center justify-between w-[70%]">
        <Text className="text-defaultText text-[30px] pr-[10%] w-[65%] text-center">
          AMORR
        </Text>
        <View className="flex-1 flex-row items-center justify-between">
          <TouchableOpacity className="">
            <Image className="object-contain" source={activityIcon} />
          </TouchableOpacity>
          <TouchableOpacity
            className=""
            onPress={() => Navigation.navigate('MainFilter')}
          >
            <Image className="object-contain" source={filterIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
