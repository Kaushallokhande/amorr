import {View, ScrollView, Image, Text, TextInput} from 'react-native';
import React,{useState} from 'react';
import MaxDistance from './MaxDistance';
import AgeRange from './AgeRange';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import AuthButton from '../AuthButton';
import Switch from '../Switch';

export default function BasicFilter({
  verified,
  setVerified,
  expandSearch,
  setExpandSearch,
  interested,
  setInterested,
  location,
  setLocation,
}) {
  const [isEnabled, setIsEnabled] = useState(false);
  return (
    <View
      className=" flex-1"
      contentContainerStyle={{flexGrow: 1}} // Ensures ScrollView takes available space
    >
      {/* Show Verified Profiles Only */}
      <View className="flex-row rounded-2xl bg-[#F5E0F7] p-3 justify-between items-center mb-4">
        <Image className="" source={PremiumIcon} />
        <Text className="text-base pl-3 text-defaultText">
          Show Verified Profiles Only
        </Text>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Switch value={isEnabled} onValueChange={setIsEnabled} />
        </View>
      </View>

      {/* Maximum Distance */}

      <Text className="text-defaultText">
        How Far Would You Go To Find The One?
      </Text>
      <MaxDistance />

      {/* Interested In */}
      <View className="mb-4 mt-3">
        <Text className="text-base text-defaultText mb-2">
          Who's Your Vibe?
        </Text>
        <TextInput
          value="Interested In Women"
          editable={false}
          className="bg-white p-2 rounded"
        />
      </View>

      {/* Perfect Age Match */}

      <AgeRange />

      {/* Neighborhood/Location */}
      <View className="mb-4">
        <Text className="text-base text-defaultText mb-2">
          Got A Neighborhood In Mind?
        </Text>
        <TextInput
          value={location}
          onChangeText={setLocation}
          className="bg-[#F5E0F7] p-2 rounded"
          style={{color: 'black'}}
        />
      </View>

      {/* Preferred Language */}
      <View className="mb-4">
        <Text className="text-base text-defaultText mb-2">
          What's The Language Of Love For You?
        </Text>
        <TextInput
          value="Preferred Language"
          placeholder="deepak"
          placeholderTextColor={'gray'}
          editable={false}
          style={{color: 'black'}}
          className="bg-[#F5E0F7] p-2 rounded"
        />
      </View>
    </View>
  );
}
