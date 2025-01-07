import React from 'react';
import {View, Text, Image, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import EditPersonalInfo from './EditPersonalInfo';
import PhotoPicker from './PhotoPicker';
import EditPrompts from './EditPrompts';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import StarTick from '../../AssetsComponents/General/StarTick';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import SlidingTabsExample from './SlidingTabsExample';
import PrefferedLanguage from '../Filter/PrefferedLanguage';

const EditPreferences = ({
  finalData,
  setFinalData,
  personalInfo,
  setPersonalInfo,
  handleChildData,
}: any) => {
  const navigation = useNavigation();
  const {
    gender,
    lookingFor,
    relationshipPreference,
    smoke,
    religion,
    pet,
    alcohol,
    gym,
    weather,
    interest,
    language,
    specInterests,
  } = finalData;
  const handleFieldClick = (field: string, options: any) => {
    console.log(field, options);
    handleChildData(field, options);
  };

  const handleRemoveInterest = (itemToRemove: any) => {
    setFinalData((prevData: {interest: any[]}) => ({
      ...prevData,
      interest: prevData.interest.filter(item => item !== itemToRemove),
    }));
  };

  const Preferences = [
    {
      label: 'What is your gender',
      field: 'gender',
      options: ['male', 'female'],
      value: gender,
    },
    {
      label: 'Looking For',
      field: 'lookingFor',
      options: ['male', 'female'],
      value: lookingFor,
    },
    {
      label: 'Relationship Type',
      field: 'relationshipPreference',
      options: ['Casual', 'Serious', 'Situationship'],
      value: relationshipPreference,
    },
  ];

  const lifestyle = [
    {
      label: specInterests[5].title,
      field: specInterests[5].code,
      options: ['Yes', 'No'],
      value: specInterests[5].answer,
    },
    {
      label: specInterests[1].title,
      field: specInterests[1].code,
      options: ['Hindu', 'Muslim'],
      value: specInterests[1].answer,
    },
    {
      label: specInterests[0].title,
      field: specInterests[0].code,
      options: ['Dog', 'Cat', 'Other'],
      value: specInterests[0].answer,
    },
    {
      label: specInterests[7].title,
      field: specInterests[7].code,
      options: ['Never', 'Sometimes', 'Often'],
      value: specInterests[7].answer,
    },
    {
      label: specInterests[3].title,
      field: specInterests[3].code,
      options: ['Everyday', 'Often', 'Sometimes', 'Never'],
      value: specInterests[3].answer,
    },
    {
      label: 'Favorite Weather',
      field: 'weather',
      options: ['Summer', 'Winter', 'Rainy'],
      value: weather,
    },
  ];

  return (
    <View>
      <ScrollView className="p-3 h-full">
        {/* Premium Section */}
        <TouchableOpacity className="bg-white flex-row justify-between items-center p-3 rounded-2xl border border-gray-300">
          <View className="flex flex-row items-center">
            <StarTick height={25} width={25} />
            <Text style={{fontSize: rf(2.2)}} className="ml-5 text-defaultText">
              Verify Your Profile
            </Text>
          </View>
          <Icon
            name="chevron-right"
            color="black"
            size={20}
            style={{marginLeft: 5}}
          />
        </TouchableOpacity>

        {/* Personal Info Section */}
        <View className="bg-[#FFFFFF] rounded-2xl mt-4 mb-4 border border-gray-300">
          <EditPersonalInfo
            personalInfo={personalInfo}
            finalData={finalData}
            setFinalData={setFinalData}
            setPersonalInfo={setPersonalInfo}
          />
        </View>

        {/* Photo Upload Section */}
        <View className="mt-6 p-2 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(2.3)}}
            className="text-defaultText font-bold m-2 pl-1">
            Upload Your Photos
          </Text>
          <PhotoPicker finalData={finalData} setFinalData={setFinalData} />
        </View>

        {/* Prompts Section */}
        <EditPrompts finalData={finalData} setFinalData={setFinalData} />

        {/* Preferences Section */}
        <View className="mt-6 p-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(2.3)}}
            className="font-bold mb-3 text-defaultText pl-1">
            Preferences:
          </Text>
          {Preferences.map(preference => (
            <TouchableOpacity
              key={preference.field}
              className="my-2 p-4 rounded-2xl flex flex-row justify-between border border-[#878A93]"
              onPress={() =>
                handleFieldClick(preference.field, preference.options)
              }>
              <Text style={{fontSize: rf(1.8)}} className="text-defaultText">
                {preference.label}
              </Text>
              <Text style={{fontSize: rf(1.8)}} className="text-gray-500">
                {preference.value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Lifestyle Section */}
        <View className="mt-6 p-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(2.3)}}
            className="font-bold mb-3 text-defaultText pl-1">
            Lifestyle:
          </Text>
          {lifestyle.map(item => (
            <TouchableOpacity
              key={item.field}
              className="my-2 flex flex-row justify-between p-4 rounded-lg border border-[#878A93]"
              onPress={() => handleFieldClick(item.field, item.options)}>
              <Text style={{fontSize: rf(1.8)}} className="text-defaultText">
                {item.label}
              </Text>
              <Text style={{fontSize: rf(1.8)}} className="text-gray-500">
                {item.value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="mt-6 p-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text
            style={{fontSize: rf(2.3)}}
            className="font-bold text-defaultText pl-1">
            Interests:
          </Text>
          <View className="flex-row flex-wrap">
            {interest?.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemoveInterest(item)}
                className="m-1 p-1 bg-white rounded-lg">
                <Text style={{fontSize: rf(1.8)}} className="text-gray-500">
                  {item} ✖️
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('MultipleInterests')}
            className="flex-row mt-4">
            <Text
              style={{fontSize: rf(1.8)}}
              className="flex-grow mr-2 p-3 text-gray-500 border border-[#878A93] rounded-xl pl-3">
              Add new interest
            </Text>
          </TouchableOpacity>
        </View>

        {/* Languages Section */}
        {/* <View
          className="mt-6 p-4 bg-[#FFFFFF] rounded-2xl border border-gray-300">
          <Text 
                style={{ fontSize: rf(2.3) }}
                className="font-bold text-defaultText">
            Languages:
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('MultipleInterests')}
            className="flex-row mt-4">
            <Text 
                style={{ fontSize: rf(1.8) }}
                className="flex-grow text-gray-500 mr-2 p-3 border border-[#878A93] rounded-xl">
              Current language
            </Text>
          </TouchableOpacity>
        </View> */}
        <View className=" p-2">
          <PrefferedLanguage
            finalData={finalData}
            setfinalData={setFinalData}
          />
        </View>

        <View className="flex flex-row items-center mt-6">
          <Text style={{fontSize: rf(1.8)}} className="text-gray-500 mx-auto">
            Joined on {'23rd September, 2024'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default EditPreferences;
