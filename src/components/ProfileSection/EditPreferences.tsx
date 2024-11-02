import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import {Button} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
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
  setSliderStatus,
}: any) => {
  const navigation = useNavigation();
  const [newInterest, setNewInterest] = useState('');
  const [languages, setLanguages] = useState(['English', 'Hindi']);
  const {
    gender,
    lookingFor,
    relationshipPreference,
    smoke,
    religion,
    pet,
    alcohol,
    gym,
    wheather,
    interest,
    language,
  } = finalData;

  const handleFieldClick = (field: string, options: any) => {
    console.log(field + options);
    handleChildData(field, options);
    setSliderStatus(true);
  };

  const handleRemove = (setState, state, itemToRemove) =>
    setState(state.filter(item => item !== itemToRemove));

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
      field: 'relationPreference',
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
      value: wheather,
    },
  ];

  const interests = {
    label: 'Select your Interests',
    field: 'interest',
    value: interest,
  };

  const LanguageOptions = {
    label: 'Select Your Language',
    field: 'language',
    options: ['English', 'Hindi'],
    value: language,
  };

  return (
    <View>
      <ScrollView className="p-3 h-full">
        <TouchableOpacity className="flex-row p-3 rounded-2xl bg-[#F5E0F7]">
          <Image source={PremiumIcon} className="w-6 h-6 translate-y-1" />
          <Text className="text-lg ml-5 text-defaultText">
            Verify Your Profile
          </Text>
        </TouchableOpacity>

        <EditPersonalInfo
          personalInfo={personalInfo}
          finalData={finalData}
          setFinalData={setFinalData}
          setPersonalInfo={setPersonalInfo}
        />

        <PhotoPicker finalData={finalData} setFinalData={setFinalData} />

        <EditPrompts finalData={finalData} setFinalData={setFinalData} />

        {/* Preferences Section */}
        <View className="mt-6 p-5 bg-[#F5E0F7] rounded-2xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Preferences:
          </Text>
          {Preferences.map(preference => (
            <TouchableOpacity
              key={preference.field}
              className="m-2 p-2 rounded-lg bg-white"
              onPress={() =>
                handleFieldClick(preference.field, preference.options)
              }>
              <Text className="text-defaultText">{preference.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Lifestyle Section */}
        <View className="mt-5 p-2 bg-[#F5E0F7] rounded-2xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Lifestyle:
          </Text>
          {lifestyle.map(item => (
            <TouchableOpacity
              key={item.field}
              className="m-2 p-2 rounded-lg bg-white"
              onPress={() => handleFieldClick(item.field, item.options)}>
              <Text className="text-defaultText">{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Interests Section */}
        <View className="mt-5 p-5 bg-[#F5E0F7] rounded-2xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Interests:
          </Text>
          <View className="flex-row flex-wrap">
            {interest?.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemove(setNewInterest, interest, item)}
                className="m-1 p-1 bg-white rounded-lg">
                <Text className="text-gray-500">{item} ✖️</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View className="flex-row mt-4">
            <TextInput
              value={newInterest}
              onChangeText={setNewInterest}
              placeholder="Add a new interest"
              placeholderTextColor={'black'}
              className="flex-grow mr-2 p-2 border rounded-lg"
            />
            <Button
              mode="contained"
              onPress={() => navigation.navigate('MultipleInterests')}>
              Add
            </Button>
          </View>
        </View>

        {/* Languages Section */}
        <View className="mt-5 p-5 mb-9 bg-[#F5E0F7] rounded-2xl">
          <Text className="text-lg font-bold mb-3 text-defaultText">
            Languages:
          </Text>
          <View className="flex-row flex-wrap">
            {languages.map((Language, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemove(setLanguages, languages, language)}
                className="m-1 p-1 bg-white rounded-lg">
                <Text className="text-gray-500">{Language} ✖️</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            onPress={() =>
              handleFieldClick(languages.field, languages.options)
            }>
            <Text className="text-defaultText">Add</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default EditPreferences;
