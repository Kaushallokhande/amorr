// GreetingCard.tsx

import React from 'react';
import { View, Text, TouchableOpacity } from "react-native";
import CircleWithArrow from '../CircleWithArrow.tsx';

const GreetingCard = ({userName, tasksDone, totalTasks, navigateTo}) => {

      return (
            <View className="bg-purple-500 mx-4 rounded-xl p-6 flex-row justify-between">
            <View>
                  <Text className="text-white text-lg">Greeting {userName}!</Text>
                  <View className="flex-row items-baseline my-7">
                      <Text className="text-white text-5xl font-bold mt-2 mr-2">{tasksDone}/{totalTasks}</Text>
                      <Text className="text-white text-sm mt-1 content-end">Task Completed</Text>
                  </View>
            </View>

            <View
            className="self-end mt-4">
              <CircleWithArrow
                radius={30}
                arrowSize={30}
                backgroundColor={'white'}
                arrowColor={'black'}
                navigateTo={navigateTo}
              />
            </View>

            </View>
      );
};

export default GreetingCard;

