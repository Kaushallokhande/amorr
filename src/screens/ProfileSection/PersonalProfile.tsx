import React, {useState} from 'react';
import {View, ScrollView} from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import PhotoPicker from '../../components/ProfileSection/PhotoPicker';

export default function PersonalProfile({coverImage, PersonalProfile}) {
  // Manage state for the photos array
  const [photos, setPhotos] = useState([AyushImage, AyushImage]);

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

  // Function to add a new photo to the photos array
  const handlePhotoUpload = newPhoto => {
    setPhotos([...photos, newPhoto]); // Update the state with the new photo
  };

  return (
    <ScrollView className="">
      <View className="relative">
        <CoverImage coverImage={coverImage} />
        <CircularProgressBar
          width={150}
          progress={60}
          ProfileImage={ProfileImage}
        />
      </View>
      <View className="translate-y-12 m-2">
        <ProfileDescription />
      </View>

      {/* Render PhotoGallery for each photo */}
      {photos.map((item, index) => (
        <PhotoGallery key={index} ph={item} pr={pr[index]} />
      ))}

      {/* Conditionally render ImagePicker if there are less than 3 photos */}
      {photos.length < 3 && (
        <View className="">
          <PhotoPicker />
        </View>
      )}
    </ScrollView>
  );
}
