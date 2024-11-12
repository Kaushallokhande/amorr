import React from 'react';
import {View, Text, ScrollView, Image, TouchableOpacity} from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import amorrCoin from '../../../assets/amorrCoin.png';
// import settingsIcon from '../../../assets/settingsIcon.png';
import Icon from 'react-native-vector-icons/MaterialIcons';
import EditIcon from '../../../assets/EditIcon.png';
import { useNavigation } from '@react-navigation/native';

interface UserProfile {
  name: string;
  age: number;
  amorrcoins: number;
  location: string;
  bio: string;
  profileCompletion: number;
  profilePic: any;
  CoverImage: any;
  height: number;
  gender: string;
  LookingFor: string[];
  MyInterest: string[];
  userPhotos: any[];
  questions: {prompts: string; answer: string}[];
}

export default function PersonalProfile() {
  const userProfile = {
    userId: 'f0982308121308',
    name: 'Deepak Kumar Shah',
    age: 20,
    dob: '28/08/2003',
    amorrcoins: 5,
    location: 'Indore, Madhya Pradesh',
    bio: 'Lorem ipsum',
    profileCompletion: 30,
    profilePic: AyushImage || ProfileIcon,
    CoverImage: AyushImage,
    height: 20,
    gender: 'F',
    LookingFor: [
      'A long-term relationship',
      'A life partner',
      'Ambition',
      'Confidence',
      'Loyalty',
    ],
    MyInterest: ['Self-care', 'Spotify', 'Ice cream', 'Literature', 'Football'],
    userPhotos: [AyushImage, AyushImage, AyushImage],
    questions: [
      {prompts: 'Lorem ipsum', answer: 'Lorem ipsum'},
      {prompts: 'Lorem ipsum', answer: 'Lorem ipsum'},
      {prompts: 'Lorem ipsum', answer: 'Lorem ipsum'},
    ],
  };
  const Navigation=useNavigation();

  return (
    <ScrollView className="bg-[#FFFFFF]">
      <View className="relative ">
        <CoverImage coverImage={userProfile.CoverImage} />
        <View className="absolute w-[100%] flex flex-row justify-between items-center p-3">
          <View className="flex flex-row">
            <Image source={amorrCoin} />
            <Text className="ml-2">{userProfile.amorrcoins}</Text>
          </View>
          <View className="flex m-2 w-[25%] justify-between flex-row">
            <TouchableOpacity className='' onPress={()=>Navigation.navigate('EditProfile')}>
              <Icon name="edit" size={30} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>Navigation.navigate('Settings')}>
              <Icon name="settings" size={30} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
        <CircularProgressBar
          width={180}
          progress={userProfile.profileCompletion}
          ProfileImage={userProfile.profilePic}
        />
      </View>
      <View className="translate-y-12 m-2">
        <ProfileDescription PartnerProfile={false} user={userProfile} />
      </View>

      {/* Render PhotoGallery for each question */}
      {userProfile.questions.map((item, index) => (
        <PhotoGallery
          PartnerProfile={false}
          key={index}
          ph={userProfile.userPhotos[index % userProfile.userPhotos.length]}
          pr={item}
        />
      ))}

      {/* Show "Add Photo" button if less than 3 photos */}
      {userProfile.userPhotos.length < 3 && (
        <View className="m-5 relative">
          <TouchableOpacity
            className="w-full h-[280px] bg-inputBg2 flex items-center justify-center border-dashed border-2 border-gray-500"
            style={{borderRadius: 15}}>
            <Text className="text-center text-[30px] bg-white leading-tight w-11 rounded-full h-11 flex items-center justify-center text-gray-600">
              +
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity className="p-3 border justify-center m-5 rounded-xl border-violet-600">
        <Text className="text-violet-600 text-center">Share your Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
