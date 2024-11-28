// TaskHeader.tsx

import React from 'react';
import { View, Text, TouchableOpacity } from "react-native";
import CircleWithArrow from '../CircleWithArrow.tsx';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';

const TaskHeader = ({title, navBackTo}) => {
    const navigation = useNavigation();
      return (
        <View className="flex-row justify-between items-center px-4 py-3 bg-white shadow-sm">
        <TouchableOpacity className="ml-3" onPress={() => navigation.navigate(navBackTo)}>
          <View className="rounded-full h-11 w-11 justify-center items-center">
            <Icon
                name="chevron-left"
                size={15}
                color={'black'}
            />
          </View>
        </TouchableOpacity>
        <Text className="text-black text-lg font-bold">{title}</Text>
        <TouchableOpacity className="mr-3">
          <View className="rounded-full h-11 w-11 justify-center items-center">
          <Icon
              name="info"
              size={15}
              color={'black'}
          />
          </View>
        </TouchableOpacity>

        </View>
      );
};

export default TaskHeader;

