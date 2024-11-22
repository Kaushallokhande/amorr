import {View, ScrollView, Image, Text, TextInput} from 'react-native';
import React, {useState} from 'react';
import MaxDistance from './MaxDistance';
import AgeRange from './AgeRange';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AuthButton from '../AuthButton';
import PrefferedLanguage from './PrefferedLanguage';
import Switch from '../Switch';
import InterestedIn from './InterestedIn';

export default function BasicFilter({finalFilterdata, setFinalFilterData}) {
  const [isEnabled, setIsEnabled] = useState(false);
  const {verified,preferredGender, location, ageRange} =
    finalFilterdata||{};
    console.log(verified);
  return (
    <View
      className=" flex-1"
      contentContainerStyle={{flexGrow: 1}} // Ensures ScrollView takes available space
    >
      {/* Show Verified Profiles Only */}
      <View className="flex-row rounded-2xl bg-[] border border-[#CACACA] p-3 justify-bet items-center mb-4">
        <View className="fle flex-row">
          <Image className="w-6 h-6" source={PremiumIcon} />
          <Text className="text-base pl-1 text-[#1D252C]">
            Show Verified Profiles Only
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Switch
            value={verified}
            onValueChange={() =>
              setFinalFilterData(prevState => ({
                ...prevState,
                verified: false,
              }))
            }
          />
        </View>
      </View>

      {/* Maximum Distance */}

      <Text className="text-defaultText">
        How Far Would You Go To Find The One?
      </Text>
      <MaxDistance
        finalFilterdata={finalFilterdata}
        setFinalFilterData={setFinalFilterData}
      />

      {/* Interested In */}
      <View className="mb-4 mt-3">
        {/* <Text className="text-base text-defaultText mb-2">
          Who's Your Vibe?
        </Text>
        <View className=" border p-3 rounded-2xl bg-[#F5E0F7] border-[#E9A8F2]">
          <Text className="text-[#1D252C] mb-3">Interested In</Text>
          <View className="flex flex-row justify-between">
            <Text className="text-gray-500">Woman</Text>
            <Icon
              name="chevron-right"
              color="black"
              size={25}
              // style={{marginLeft: 5}}
            />
          </View>
        </View> */}
        <InterestedIn finalFilterdata={finalFilterdata} setFinalFilterData={setFinalFilterData}/>
      </View>

      {/* Perfect Age Match */}
      <View className="mb-4 mt-3">
        <Text className="text-base text-defaultText mb-2">
          What’s your perfect age match?
        </Text>
        <AgeRange
          finalFilterdata={finalFilterdata}
          setFinalFilterData={setFinalFilterData}
        />
      </View>

      {/* Neighborhood/Location */}
      <View className="mb-4">
        <Text className="text-base text-defaultText mb-2">
          Got A Neighborhood In Mind?
        </Text>
        <View className="bg-[#F5E0F7] p-3 rounded-2xl border  border-[#E9A8F2]">
          <Text className="text-[#1D252C]">Neighborhood/Location</Text>
          <View className="flex justify-between mt-3 flex-row">
            <Text className="text-defaultText">Jankipuram</Text>
            <Icon
              name="chevron-right"
              color="black"
              size={30}
            />
          </View>
        </View>
      </View>

      {/* Preferred Language */}
      <View className="mb-4">
        {/* <Text className="text-base text-defaultText mb-2">
          What's The Language Of Love For You?
        </Text>
        <View className="bg-[#F5E0F7] p-3 rounded-3xl flex flex-row justify-between border border-[#E9A8F2]">
          <Text className="text-defaultText justify-center mt-1">
            Preferred Language
          </Text>
          <Icon
            name="chevron-right"
            color="black"
            size={30}
            // style={{marginLeft: 5}}
          />
        </View> */}
        <PrefferedLanguage finalFilterdata={finalFilterdata} setFinalFilterData={setFinalFilterData} />
      </View>
    </View>
  );
}
