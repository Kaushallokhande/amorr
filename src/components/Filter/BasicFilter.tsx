import { View, ScrollView, Image, Text, TextInput } from 'react-native';
import React, { useState } from 'react';
import MaxDistance from './MaxDistance';
import AgeRange from './AgeRange';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import PrefferedLanguage from './PrefferedLanguage';
import Switch from '../Switch';
import InterestedIn from './InterestedIn';

export default function BasicFilter({ finalFilterdata, setFinalFilterData }: any) {
  const [isEnabled, setIsEnabled] = useState(finalFilterdata.verified);
  return (
    <View
      className=" flex-1"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      {/* Show Verified Profiles Only */}
      <View className="flex-row rounded-2xl border border-[#CACACA] p-3 justify-between items-center mb-4">
        <View className="flex flex-row">
          <Image className="w-6 h-6" source={PremiumIcon} />
          <Text className="text-base pl-1 text-[#1D252C]">
            Show Verified Profiles Only
          </Text>
        </View>
        <View>
          <Switch
            value={isEnabled}
            onValueChange={
              () => {
                setFinalFilterData((prevState: any) => ({
                  ...prevState,
                  verified: !prevState.verified
                }))
                setIsEnabled(!isEnabled);
              }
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
        <InterestedIn finalFilterdata={finalFilterdata} setFinalFilterData={setFinalFilterData} />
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
      {/* <View className="mb-4">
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
      </View> */}

      {/* Preferred Language */}
      <View className="mb-4">
        <PrefferedLanguage finalFilterdata={finalFilterdata} setFinalFilterData={setFinalFilterData} />
      </View>
    </View>
  );
}
