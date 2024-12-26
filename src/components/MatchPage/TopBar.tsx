import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import userIcon from '../../../assets/userIcon.jpeg';
import activityIcon from '../../../assets/activityBtn.png';
import filterIcon from '../../../assets/filterBtn.png';
import { useNavigation } from '@react-navigation/native';
import AmorrLogo from '../../AssetsComponents/General/AmorrLogo.tsx';
import FilterIcon from '../../AssetsComponents/General/FilterIcon.tsx';
import NotificationsIconComp from '../../AssetsComponents/General/NotificationsIconComp.tsx';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function TopBar({ profileImg }: any) {
  const Navigation = useNavigation();
  return (
    <View className="z-[4] w-full px-6 flex-row justify-between items-center">
      <View className="ml-2">
        <AmorrLogo height={hp('9%')} width={wp('25%')} />
      </View>
      <View className="flex-1 flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center justify-end ">
          <TouchableOpacity className="p-3"
            onPress={() => Navigation.navigate('NotificationsPage')}
          >
            <NotificationsIconComp height={hp('3%')} width={hp('3%')} />
          </TouchableOpacity>
          <TouchableOpacity
            className="p-3"
            onPress={() => Navigation.navigate('MainFilter')}
          >
            <FilterIcon height={hp('3%')} width={hp('3%')} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
