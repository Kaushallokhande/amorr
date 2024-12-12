

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import amorrCoin from '../../../assets/amorrCoin.png';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import callApi from '../../util/api';
import { getCurUser } from '../../util/getUser';

export default function PersonalProfile() {
  const [curUser, setCurUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchProfileData = async () => {
      console.log('Fetching profile data...');
      try {
        const user = await getCurUser();
        setCurUser(user);
        if (user?.profileID) {
          const response = await callApi(
            '/profile/fetch/id',
            { profileID: user.profileID },
            'POST'
          );
          if (response?.statusCode === 200) {
            setProfile(response?.data);
            console.log(profile?.promptsAnswers, 'profile');
          } else {
            console.error('Failed to fetch profile:', response?.message);
          }
        }
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };

    fetchProfileData();
  }, []);

  if (!curUser || !profile) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView className="bg-[#FFFFFF]">
      {/* Cover Section */}
      <View className="relative">
        <CoverImage coverImage={profile?.userPhotos[0]?.url || AyushImage} /> 
        <View className="absolute w-[100%] flex flex-row justify-between items-center p-3">
          <View className="flex flex-row">
            <Image source={amorrCoin} />
            <Text className="ml-2">{profile.amorrcoins}</Text>
          </View>
          <View className="flex m-2 w-[25%] justify-between flex-row">
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
              <Icon name="edit" size={30} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
              <Icon name="settings" size={30} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
        <CircularProgressBar
          width={180}
          progress={profile.profileCompletion || 0}
          ProfileImage={profile?.userPhotos[1]?.url || ProfileIcon}
        />
      </View>

      {/* Profile Description */}
      <View className="translate-y-12 m-2 mb-8">
        <ProfileDescription PartnerProfile={false} user={profile} />
      </View>

      {/* Photo Gallery */}
      {profile?.userPhotos?.length > profile?.promptsAnswers?.length ? (
        profile?.userPhotos?.map((photo: any, index: any) => (
          <PhotoGallery
            PersonalUserPhotos={profile?.userPhotos.length}
            PartnerProfile={false}
            key={index}
            ph={photo.url}
            pr={profile.promptsAnswers[index]}
            profileId={profile.profileID}
          />
        ))
      ) : (
        profile?.promptsAnswers?.map((prompt: any, index: any) => (
          <PhotoGallery
            PersonalUserPhotos={profile?.userPhotos.length}
            PartnerProfile={false}
            key={index}
            ph={profile?.userPhotos[index]?.url}
            pr={prompt}
            profileId={profile.profileID}
          />
        ))
      )
      }
      

      {/* Add Photo Button */}
      {/* {profile.userPhotos?.length < 2 && (
        <View className="m-5 my-8 relative">
          <TouchableOpacity
            className="w-full h-[280px] bg-inputBg2 flex items-center justify-center border-dashed border-2 border-gray-500"
            style={{ borderRadius: 15 }}>
            <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">
              +
            </Text>
          </TouchableOpacity>
        </View>
      )} */}

      {/* Share Profile Button */}
      <TouchableOpacity className="p-3 border justify-center m-5 rounded-xl border-violet-600">
        <Text className="text-violet-600 text-center">Share your Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
