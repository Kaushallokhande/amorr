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
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function Main() {
  const Navigation = useNavigation();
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
    <View>

    <ScrollView
      className="bg-[#FFFFFF] first-letter"
      contentContainerStyle={{flexGrow: 1}}>
      <View className=" -mt-3 h-[160] w-[100vw]">

        <View className="flex-1 mt-7 justify-between flex-row">
          <Icon
            name="chevron-left"
            color="black"
            size={hp('5%')}
            style={{marginLeft: 5}}
            onPress={() => Navigation.goBack()}
          />
          <View>
            <Text
                style={{ fontSize: rf(2.4) }}
                className="text-defaultText font-semibold translate-y-2">
              Refine your match
            </Text>
          </View>
          <View className="w-10"></View>
        </View>

        <View className="justify-center gap-3 flex flex-row mb-4">
          <TouchableOpacity
            onPress={toggleBasicFilter}
            className="text-defaultText">
            {/* Linear Gradient for Basic Filters */}
            {viewBasicFilter ? (
              <View className="bg-[#5108C4] px-3 rounded-full">
                <Text
                    style={{ fontSize: rf(1.8) }}
                    className="text-white p-2 ">Basic Filters</Text>
              </View>
            ) : (
              <View className="bg-white px-3 rounded-full">
                <Text
                    style={{ fontSize: rf(1.8) }}
                    className="text-defaultText p-2 ">Basic Filters</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleAdvancedFilter}
            className="text-defaultText">
            {/* Linear Gradient for Basic Filters */}
            { !viewBasicFilter ? (<View className="bg-[#5108C4] px-3 rounded-full">
                <Text
                    style={{ fontSize: rf(1.8) }}
                    className="text-white p-2 ">Advanced Filters</Text>
              </View>
            ) : (<View className="bg-white px-3 rounded-full">
                <Text
                    style={{ fontSize: rf(1.8) }}
                    className="text-defaultText p-2 ">Advanced Filters</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <View className="h-[1px] bg-gray-400 mb-5">
      </View>

      <View className="flex-1">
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

      </View>
    </ScrollView>
    <View className='bg-white absolute bottom-0 right-0 left-0 pb-4 pt-3'>
      <TouchableOpacity className="bg-[#752CC8] rounded-2xl mx-3 p-4 " onPress={applyPreference}>
        <Text className="text-white text-base font-bold text-center">Apply</Text>
      </TouchableOpacity>
    </View>
    </View>
  );
}
