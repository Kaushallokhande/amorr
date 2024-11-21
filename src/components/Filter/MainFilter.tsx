import {View, ScrollView, Text} from 'react-native';
import React, {useState} from 'react';
import BasicFilter from './BasicFilter';
import AdvancedFilter from './AdvancedFilter';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AuthButton from '../AuthButton';

import {TouchableOpacity} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';

export default function Main() {
  const [verified, setVerified] = useState(false);
  const [expandSearch, setExpandSearch] = useState(true);
  const [interested, setInterested] = useState('Female');
  const [location, setLocation] = useState('India');

  const [finalFilterdata, setFinalFilterData] = useState({
    userID:"",
    verified: false,
    expandSearch: true,
    preferredGender: 'Female',
    location: 'India',
    ageRange: {
      min: 0,
      max: 0,
    },
  });
  const [viewBasicFilter, setViewBasicFilter] = useState(true); // Default to basic filters
  //const [bg, setBg] = useState('white');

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
              // verified={verified}
              // setVerified={setVerified}
              // expandSearch={expandSearch}
              // setExpandSearch={setExpandSearch}
              // interested={interested}
              // setInterested={setInterested}
              // location={location}
              // setLocation={setLocation}
              finalfilterData={finalFilterdata}
              setFinalFilterData={setFinalFilterData}
            />
          ) : (
            <AdvancedFilter />
          )}
        </View>
        <View className="m-2 p-2">
          <AuthButton btnLabel={'Apply'} />
        </View>
      </View>
    </ScrollView>
  );
}
