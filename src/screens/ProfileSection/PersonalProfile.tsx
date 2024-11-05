import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import {useNavigation} from '@react-navigation/native';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import ImagePicker from '../../components/ProfileSection/PhotoPicker';

export default function PersonalProfile({coverImage, PersonalProfile}: any) {
  // Manage state for the photos array
  const [photos, setPhotos] = useState([AyushImage]);

  const ProfileImage = PersonalProfile ? PersonalProfile : ProfileIcon;

  const pr = [
    {
      prompt: 'What is the capital of France?',
      answer: 'Paris',
    },
    {
      prompt: 'What is 2 + 2?',
      answer: '4',
    },
    {
      prompt: 'What color is the sky?',
      answer: 'Blue',
    },
  ];
  return (
    <ScrollView className="bg-[#FFFFFF]">
      <View className="relative">
        <CoverImage CoverImage={CoverImage} />
        <CircularProgressBar
          width={180}
          progress={60}
          ProfileImage={ProfileImage}
        />
      </View>
      <View className="translate-y-12 m-2">
        <ProfileDescription PartnerProfile={false} />
      </View>

      {/* Render PhotoGallery for each photo */}
      {pr.map((item, index) => (
        <PhotoGallery key={index} ph={photos[index]} pr={item} />
      ))}

      {photos.length < 3 && (
        <View className="m-5   relative">
          <ScrollView className="border-dashed border-[2px] border-gray-500">
            <TouchableOpacity
              className="w-full h-[280] bg-inputBg2 flex items-center justify-center"
              style={{borderRadius: 15, borderStyle: 'dashed'}}>
              <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">
                +
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}
      <TouchableOpacity className='p-3 border justify-center m-5 rounded-xl border-violet-600'>
        <Text className='text-violet-600 text-center'>Share your Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// COMMENTS FROM AYUSH
// All the prompts are not being rendered, only mapping is done over photos...

// Consider giving types as it is TypeScript
// Here the <ImagePicker /> should not be used, we should use a component where the + button is covering whole width
