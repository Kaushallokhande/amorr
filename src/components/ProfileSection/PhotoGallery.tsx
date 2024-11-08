import React from 'react';
import { View, Text, Image } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Like from '../../../assets/Like.png';
import callApi from '../../util/api';
import BlurredImagePlaceholder from './BlurredImagePlaceholder';

export default function PhotoGallery({
  key,
  PersonalUserPhotos,
  ph,
  pr,
  bgPr,
  profileId,
  curUser,
  PartnerProfile,
}: any) {
  const likeProfile = async () => {
    const payload = {
      profileId: curUser?._j?.profileID, // Pass the logged-in user's ID here
      targetUserId: profileId, // The ID of the profile being liked
      action: "like"
    };

    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result.statusCode === 200) {
        console.log('Profile liked successfully:', result);
      }
    } catch (error) {
      console.error('Error liking profile:', error);
    }
  };
  //ph=Arrays of photo pr->Arrays of promts and answer and bgpr->background color of prompts and answer as it's different for recciver and sender
  return (
    <View className="mb-4 mx-3 p-2">
      <View className="relative">
        {ph  && PersonalUserPhotos>=3 &&  (
          <Image
            className=" w-[100%] mb-5  rounded-lg"
            source={ph}
            style={{}}
            resizeMode="cover" // Cover the area
          />
        )}
        {ph && PersonalUserPhotos < 3 && key > 0 && (
          <BlurredImagePlaceholder uri={ph}/>  
        )}
        
        {ph !== null && PersonalUserPhotos>=3 && PartnerProfile && (
          <Image
            className=" w-90 h-90 mb-5  rounded-full absolute bottom-2 left-2"
            source={Like}
          />
        )}
      </View>
      <View className="">
        {pr && (
          <View className={`bg-[#f3f3f3] border border-[#cacaca] p-4  rounded-lg`}>
            <Text className="text-lg font-semibold text-gray-800">
              {pr.prompt}
            </Text>
            <Text className={`text-base text-gray-600`}>{pr.answer}</Text>
          </View>
        )}
      </View>
    </View>
  );
}
