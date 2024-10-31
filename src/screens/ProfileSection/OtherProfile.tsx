import React, { useEffect, useState } from 'react';
import { View, ScrollView, Image, Text } from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import PhotoPicker from '../../components/ProfileSection/PhotoPicker';
import ProfilePhoto from '../../components/ProfilePhoto';
import Like from '../../../assets/Like.png';
import BlurredPhoto from '../../../assets/BlurredPhoto.png'
import CompatibilityScore from '../../components/ProfileSection/CompatibilityScore';
import { TouchableOpacity } from 'react-native-gesture-handler';
import callApi from '../../util/api';

export default function OtherProfile({ coverImage, PersonalProfile, MyTotalPhotos, route }: any) {
  // Manage state for the photos arrayc
  const { profileId } = route.params;
  const totalPhotos = 2;
  const [photos, setPhotos] = useState([AyushImage, AyushImage, AyushImage]);
  const [selectedInterest, setSelectedInterest] = useState([]);
  const [curProfile, setCurProfile] = useState({});

  const ProfileImage = PersonalProfile ? PersonalProfile : ProfileIcon;

  useEffect(() => {
    console.log(profileId);
    const getProfile = async () => {
      const response = callApi(`/profile/fetchById`, { userId: profileId }, 'POST');
      if(response?.statusCode === 200) {
        setCurProfile(response?.data);
      }
    }
    getProfile();
    console.log(curProfile)
  }, [profileId]);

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
    <ScrollView className="">
      <View className="relative">
        <CoverImage coverImage={coverImage} />
        <ProfilePhoto width={200} editable={false} ProfileImage={AyushImage} />
      </View>

      <View className="translate-y-12 m-2">
        <ProfileDescription />
      </View>

      {/* Render PhotoGallery for each photo */}
      {photos.map((item, index) => {
        // Use BlurredPhoto based on conditions
        const displayImage = index >= 1 && totalPhotos < 3 ? BlurredPhoto : item;

        return (
          <View key={index} className="relative">
            <Image source={Like} />
            <View>
              <PhotoGallery ph={displayImage} pr={pr[index]} />
            </View>
          </View>
        );
      })}
      <TouchableOpacity className='border p-3 m-4 rounded-xl border-[#5108C4]'>
        <Text className='text-defaultText text-center text-[#5108C4]'>Recommend Them to a friend</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
