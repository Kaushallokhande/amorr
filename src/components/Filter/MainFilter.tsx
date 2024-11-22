import {View, ScrollView, Text, Alert} from 'react-native';
import React, {useState} from 'react';
import BasicFilter from './BasicFilter';
import AdvancedFilter from './AdvancedFilter';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AuthButton from '../AuthButton';

import {TouchableOpacity} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import callApi from '../../util/api';
import GradientBackground from '../GradientBackground';

export default function Main() {
  const [verified, setVerified] = useState(false);
  const [expandSearch, setExpandSearch] = useState(true);
  const [interested, setInterested] = useState('Female');
  const [location, setLocation] = useState('India');

  const [finalFilterdata, setFinalFilterData] = useState({
    userID: '6713e6ef4330778b2e5201d8',
    verified: false,
    expandSearch: true,
    preferredGender: 'Female',
    location: 'India',
    ageRange: {
      min: 18,
      max: 100,
    },
    somkinghabits: '',
    religion: '',
    petPreference: '',
    alcohol: '',
  });

  const applyPreference = async () => {
    try {
      const Response = await callApi('/preference', finalFilterdata, 'POST');
      console.log(Response.data);
      if (Response.statusCode === 200) {
        console.log('Applied preference successfully');
        Alert.alert('Success', 'Preferences applied');
      } else {
        Alert.alert('could not updated the preference');
      }
    } catch (error) {
      console.log(error);
      console.error('Error making API request:', error);
      Alert.alert(
        'Error',
        'An error occurred while updating your preferences.',
      );
    }
  };
  const [viewBasicFilter, setViewBasicFilter] = useState(true); // Default to basic filters
  //const [bg, setBg] = useState('white');
  console.log(finalFilterdata);
  const toggleBasicFilter = () => {
    setViewBasicFilter(true);
  };

  const toggleAdvancedFilter = () => {
    setViewBasicFilter(false);
  };

  return (
    <ScrollView
      className="p-2 bg-[#FFFFFF] first-letter"
      contentContainerStyle={{flexGrow: 1}}>
      <View className=" mb-5 h-[150]">
        <View className="flex-1 mt-4 justify-between flex-row">
          <Icon
            name="chevron-right"
            color="black"
            size={50}
            style={{marginLeft: 5}}
          />
          <View>
            <Text className="text-defaultText font-semibold translate-y-2 text-2xl pr-16 ">
              Refine your match
            </Text>
          </View>
        </View>

        <View className="justify-evenly flex flex-row">
          <TouchableOpacity
            onPress={toggleBasicFilter}
            className="text-defaultText rounded-2xl">
            {/* Linear Gradient for Basic Filters */}
            {viewBasicFilter ? (
              <LinearGradient
                colors={['#994ECC', '#5108C4']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={{borderRadius: 10}}>
                <Text className="text-white p-2 ">Basic Filters</Text>
              </LinearGradient>
            ) : (
              <Text className="text-defaultText">Basic Filters</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleAdvancedFilter}
            className=" m-2 text-defaultText">
            {/* Linear Gradient for Advanced Filters */}
            {!viewBasicFilter ? (
              <LinearGradient
                colors={['#994ECC', '#5108C4']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={{borderRadius: 10}}>
                <Text className="text-white p-2">Advanced Filters</Text>
              </LinearGradient>
            ) : (
              <Text className="text-defaultText">Advanced Filters</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View className="flex-1 border-t">
        <View className="mt-4 p-2">
          {viewBasicFilter ? (
            <BasicFilter
              finalFilterdata={finalFilterdata}
              setFinalFilterData={setFinalFilterData}
            />
          ) : (
            <AdvancedFilter />
          )}
        </View>
        <GradientBackground className='rounded-2xl m-3 mb-4'>
          <TouchableOpacity className="m-2  p-2" onPress={applyPreference}>
            <Text className="text-black text-center">Apply</Text>
          </TouchableOpacity>
        </GradientBackground>
      </View>
    </ScrollView>
  );
}
