import React, {useCallback, useEffect, useState} from 'react';
import {View, ScrollView, Text, Alert} from 'react-native';
import CoverImage from '../../components/ProfileSection/CoverImage';
import EditPreferences from '../../components/ProfileSection/EditPreferences';
import AyushImage from '../../../assets/AyushProfile.png';
import ProfilePhoto from '../../components/ProfilePhoto';
import BottomToUpSlider from '../../components/ProfileSection/BottomToUpSlider';
import Icon from 'react-native-vector-icons/Entypo';
import {Button} from 'react-native-paper';
import callApi from '../../util/api';

export default function EditProfile() {
  const [temp, setTemp] = useState({
    field: '',
    options: [],
  });
  const [finalData, setFinalData] = useState({
    userID: '6714ea297edf4246c3e6f4cb',
    profileVerify: 'false',
    profilePic: AyushImage,
    username: 'Deepak kumar shah',
    coverPic: AyushImage,
    bio: 'i am a good boy',
    gender: 'm',
    lookingFor: 'f',
    location: 'indore madhyaPradesh',
    dob: '28 August 2003',
    height: '6 foot',
    relationshipPreference: 'Life Long partner',
    education: 'dav school',
    userPhotos: [
      {
        label: 'Vacation',
        url: AyushImage,
      },
      {
        label: 'Profile Pic',
        url: AyushImage,
      },
    ],
    promptsAnswers: [
      {
        prompt: "What's your favorite hobby?",
        ans: 'I love playing basketball.',
      },
      {
        prompt: "What's your dream vacation?",
        ans: 'A trip to Japan to experience the culture and food.',
      },
    ],
    smoke: '',
    religion: '',
    pet: '',
    alcohol: '',
    gym: '',
    wheather: '',
    interests: [],
    language: [],
  });
  const [status, setStatus] = useState(false);
  const handleChildData = useCallback((field, options) => {
    console.log(field + options);
    setTemp({field: field, options: options});
    setStatus(true);
  }, []);
  console.log(finalData.profilePic);
  const FinalSave = async () => {
    console.log(finalData);
    try {
      const response = await callApi('/profile/update', finalData, 'POST');
      console.log(response);
      if (response.statusCode === 200) {
        console.log('User updated successfully');
        Alert.alert('Success', 'Profile updated successfully');
      } else {
        Alert.alert('Update Failed', 'Could not update profile');
      }
    } catch (error) {
      console.error('Error making API request:', error);
      Alert.alert('Error', 'An error occurred while updating your profile.');
    }
  };
  return (
    <View>
      <ScrollView>
        <View className="flex flex-row justify-between pt-7 px-5">
          <Icon name="cross" size={30} onPress={() => {}} />
          <Text className="text-defaultText font-bold text-2xl">
            Edit Profile
          </Text>
          <Button onPress={() => FinalSave()} className="w-20">
            <Text className="text-xl">Save</Text>
          </Button>
        </View>

        <Text className="text-lightGrayText m-2 text-center">
          Lorem ipsum dolor sit amet consectetur
        </Text>

        <CoverImage
          editable={true}
          finalData={finalData}
          setFinalData={setFinalData}
        />
        <View className="mb-16">
          <ProfilePhoto
            width={200}
            finalData={finalData}
            setFinalData={setFinalData}
            editable={true}
          />
        </View>
        <EditPreferences
          finalData={finalData}
          setFinalData={setFinalData}
          handleChildData={handleChildData}
        />
        {status && (
          <BottomToUpSlider
            finalData={finalData}
            setFinalData={setFinalData}
            sliderContent={temp}
            setStatus={() => setStatus(false)}
          />
        )}
        <Text className='text-defaultText'>Joined On 23rd September,2024</Text>
      </ScrollView>
    </View>
  );
}
