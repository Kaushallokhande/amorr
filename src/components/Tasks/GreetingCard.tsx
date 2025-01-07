// GreetingCard.tsx

import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from "react-native";
import CircleWithArrow from '../CircleWithArrow.tsx';
import GreetingCardTaskComp from '../../AssetsComponents/General/GreetingCardTaskComp.tsx';
import GreetingImage from '../../../assets/greeting_card.png';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
const GreetingCard = ({userName, tasksDone, totalTasks, navigateTo}) => {
      return (
            <ImageBackground
              source={require('../../../assets/greeting_card.png')} // Use require for local assets
              style={{
                height: '38vh',
                marginHorizontal: wp('5%'),
                borderRadius: 20, // Add border radius for rounded corners
                overflow: 'hidden', // Ensure the image respects border radius
              }}
            >
              <View className="mx-4 p-4 pt-8 rounded-xl flex-row justify-between">
                <View>
                  <Text 
                        style={{ fontSize: rf(2.8) }}
                        className="text-white">Greeting {userName}!</Text>
                  <View className="flex-row items-baseline my-4">
                    <Text 
                        style={{ fontSize: rf(4.5) }}
                        className="text-white font-bold mt-2 mr-2">
                      {tasksDone}/{totalTasks}
                    </Text>
                    <Text 
                        style={{ fontSize: rf(2.2) }}
                        className="text-white text-sm mt-1 content-end">Task Completed</Text>
                  </View>
                </View>
        
                <View className="self-end mt-4">
                  <CircleWithArrow
                    radius={hp('3%')}
                    arrowSize={hp('3%')}
                    backgroundColor={'white'}
                    arrowColor={'black'}
                    navigateTo={navigateTo}
                  />
                </View>
              </View>
            </ImageBackground>
          );
};

export default GreetingCard;

