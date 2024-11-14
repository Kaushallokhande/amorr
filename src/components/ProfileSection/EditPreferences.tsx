import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import EditPersonalInfo from './EditPersonalInfo';
import PhotoPicker from './PhotoPicker';
import EditPrompts from './EditPrompts';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import AyushProfile from '../../../assets/AyushProfile.png';
import MultipleInterests from '../../screens/auth/register/MultipleInterests';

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
  } = finalData;

  const handleFieldClick = (field: string, options: any) => {
    console.log(field,options);
    handleChildData(field, options);
  };

  const handleRemoveInterest = (itemToRemove: any) => {
    setFinalData((prevData: {interest: any[]}) => ({
      ...prevData,
      interest: prevData.interest.filter(item => item !== itemToRemove),
    }));
  };

  const handleRemoveLanguage = (languageToRemove: string) => {
    setFinalData((prevData: {language: any[]}) => ({
      ...prevData,
      language: prevData.language.filter(item => item != languageToRemove),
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
      label: 'Do you smoke',
      field: 'smoke',
      options: ['Yes', 'No'],
      value: smoke,
    },
    {
      label: 'What is your Religion',
      field: 'religion',
      options: ['Hindu', 'Muslim'],
      value: religion,
    },
    {
      label: 'Do you own a Pet',
      field: 'pet',
      options: ['Dog', 'Cat', 'Other'],
      value: pet,
    },
    {
      label: 'Do you drink Alcohol',
      field: 'alcohol',
      options: ['Never', 'Sometimes', 'Often'],
      value: alcohol,
    },
    {
      label: 'Exercise or Gym',
      field: 'gym',
      options: ['Everyday', 'Often', 'Sometimes', 'Never'],
      value: gym,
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
        <TouchableOpacity className="flex-row justify-between p-3 rounded-2xl border border-[#878A93]">
          <Image source={PremiumIcon} className="w-6 h-6 translate-y-1" />
          <Text className="text-lg ml-5 text-defaultText">
            Verify Your Profile
          </Text>
          <Icon
            name="chevron-right"
            color="black"
            size={20}
            style={{marginLeft: 5}}
          />
        </TouchableOpacity>

        {/* Personal Info Section */}
        <View
          style={{elevation: 3}}
          className="bg-[#FFFFFF] rounded-2xl mt-4 mb-4">
          <EditPersonalInfo
            personalInfo={personalInfo}
            finalData={finalData}
            setFinalData={setFinalData}
            setPersonalInfo={setPersonalInfo}
          />
        </View>

        {/* Photo Upload Section */}
        <View className="bg-[#FFFFFF]">
          <Text className="text-defaultText font-bold text-xl m-2 pl-2">
            Upload Your Photos
          </Text>
          <PhotoPicker finalData={finalData} setFinalData={setFinalData} />
        </View>

        {/* Prompts Section */}
        <EditPrompts finalData={finalData} setFinalData={setFinalData} />

        {/* Preferences Section */}
        <View
          style={{elevation: 3}}
          className="mt-6 p-2 bg-[#FFFFFF] rounded-3xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Preferences:
          </Text>
          {Preferences.map(preference => (
            <TouchableOpacity
              key={preference.field}
              className="m-2 p-4 rounded-2xl flex flex-row justify-between border border-[#878A93]"
              onPress={() =>
                handleFieldClick(preference.field, preference.options)
              }>
              <Text className="text-defaultText">{preference.label}</Text>
              <Text className="text-defaultText">{preference.value}</Text>
              <Icon
                name="chevron-right"
                color="black"
                size={20}
                style={{marginLeft: 5}}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Lifestyle Section */}
        <View
          style={{elevation: 3}}
          className="mt-5 p-2 bg-[#FFFFFF] rounded-2xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Lifestyle:
          </Text>
          {lifestyle.map(item => (
            <TouchableOpacity
              key={item.field}
              className="m-2 flex flex-row justify-between p-4 rounded-lg border border-[#878A93]"
              onPress={() => handleFieldClick(item.field, item.options)}>
              <Text className="text-defaultText">{item.label}</Text>
              <Text className="text-defaultText">{item.value}</Text>
              <Icon
                name="chevron-right"
                color="black"
                size={20}
                style={{marginLeft: 5}}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Interests Section */}
        <View
          style={{elevation: 3}}
          className="mt-5 p-5 bg-[#FFFFFF] rounded-2xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Interests:
          </Text>
          <View className="flex-row flex-wrap">
            {interest?.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemoveInterest(item)}
                className="m-1 p-1 bg-white rounded-lg">
                <Text className="text-gray-500">{item} ✖️</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('MultipleInterests')}
            className="flex-row mt-4">
            <Text className="flex-grow mr-2 p-3 border border-[#878A93] rounded-xl">
              Add new interest
            </Text>
          </TouchableOpacity>
        </View>

        {/* Languages Section */}
        <View
          style={{elevation: 3}}
          className="mt-5 bg-[#FFFFFF] p-5 mb-9 rounded-2xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Languages:
          </Text>
          <View className="flex-row flex-wrap">
            {language.map((language, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemoveLanguage(language)}
                className="m-1 p-1 bg-white rounded-lg">
                <Text className="text-gray-500">{language} ✖️</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default EditPreferences;
