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
import CoinComp from '../../AssetsComponents/General/CoinComp.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import AddImageComp from '../../AssetsComponents/General/AddImageComp.tsx';
import AddImageBigComp from '../../AssetsComponents/General/AddImageBigComp.tsx';
import ImageCropPicker from 'react-native-image-crop-picker';
import { useToast } from "react-native-toast-notifications";

export default function PersonalProfile() {
  const toast = useToast();
  const [curUser, setCurUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const navigation = useNavigation();
  const profilePhotos = [];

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
            console.log(response?.data?.userPhotos);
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

  const handleImagePicker = async (index: number) => {
    try {
      const croppedImage = await ImageCropPicker.openPicker({
        mediaType: 'photo',
        cropping: true,
        cropperCircleOverlay: index === 1 ? true : false,
        freeStyleCropEnabled: true,
        width: 400,
        height: 400,
      });

      // Write upload the image to the server after it's selection
    } catch (error) {
      console.log(error);
      toast.show("Failed to select or upload the image.", {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
    }
  };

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
      <View className="relative items-center">
        <LinearGradient
          style={{zIndex: 2, height: hp('12%'), marginBottom: -hp('12%') }}
          className="w-full" 
          colors={['#00000099', '#00000000']}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}>
        </LinearGradient>
        <CoverImage coverImage={profile?.userPhotos[0]?.url || AyushImage} />
        <View 
          style={{zIndex: 2}}
          className="absolute w-[100%] flex flex-row justify-between items-center p-3">
          <View className="flex flex-row items-center">
            <CoinComp height={hp('3.5%')} width={hp('3.5%')} />
            <Text
                style={{ fontSize: rf(2.2) }}
                className="ml-2 text-white">{profile.amorrcoins|0}</Text>
          </View>
          <View
            style={{ gap: wp('6%') }}
            className="flex m-2 w-[25%] justify-center flex-row">
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
              <Icon name="edit" size={hp('3.5%')} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
              <Icon name="settings" size={hp('3.5%')} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>
        <CircularProgressBar
          width={wp('50%')}
          progress={profile.profileCompletion || 40}
          ProfileImage={profile?.userPhotos[1]?.url || ProfileIcon}
        />
      </View>

      {/* Profile Description */}
      <View style={{ marginTop: -hp('4%') }} className="translate-y-12 p-3">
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
      )}
      { profile?.userPhotos?.length < 4 &&  
        <TouchableOpacity 
          onPress={handleImagePicker}
          style={{
            marginTop: hp('5%'), 
            marginHorizontal: 'auto',
          }}>
          <AddImageBigComp height={wp('90%')} width={wp('90%')} />
        </TouchableOpacity>
      }

      {/* Share Profile Button */}
      <TouchableOpacity 
        style={{
          marginTop: hp('7%'), 
          marginHorizontal: wp('5%'),
          marginBottom: wp('5%')}}
        className="p-3 border justify-center rounded-xl border-violet-600">
        <Text
            style={{ fontSize: rf(2.2) }}
            className="text-violet-600 text-center">Share your Profile</Text>
      </TouchableOpacity>

      <View className="flex flex-row items-center">
        <Text
          style={{ fontSize: rf(1.7) }}
          className="text-gray-500 mx-auto mb-4"
        >
          Joined on {profile.joiningDate || "23rd September, 2024"}
        </Text>
      </View>
    </ScrollView>
  );
}
