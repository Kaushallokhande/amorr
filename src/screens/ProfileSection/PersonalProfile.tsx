import React from 'react';
import { View, Text } from 'react-native';
import BirthDateImg from '../../../assets/BirthdateImg.png'
import AyushImage from '../../../assets/AyushProfile.png'
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import { ScrollView } from 'react-native-gesture-handler';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CompatibilityScore from '../../components/ProfileSection/CompatibilityScore';

export default function PersonalProfile() {
  const ph = [
    AyushImage,
    AyushImage,
    AyushImage
  ];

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
    <View>
      <Text className="text-defaultText">Personal Profile</Text>
      <CoverImage/>
   
      <ProfileDescription/>
      {ph.length >= 3 && ph.length >= pr.length &&
        ph.map((item, index) => (
          <PhotoGallery ph={item} pr={pr[index]} />
        ))}
    </View>
  );
}
