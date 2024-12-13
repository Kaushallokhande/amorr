import React from 'react';
import { View, Text, Image } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Like from '../../../assets/Like.png';
import callApi from '../../util/api';
import BlurredImagePlaceholder from './BlurredImagePlaceholder';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function PhotoGallery({
  key,
  PersonalUserPhotos,
  ph,
  pr,
  profileId,
  curUser,
  PartnerProfile,
}: any) {
  const likeProfile = async () => {
    const payload = {
      profileId: curUser?._j?.profileID, 
      targetUserId: profileId, 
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
 
  return (
    <View className="my-4 mx-3 p-2">
      <View className="relative">
        {ph && PersonalUserPhotos >= 3 && (
          <Image
            className=" w-[100%] mb-5  rounded-lg"
            source={ph}
            style={{}}
            resizeMode="cover" // Cover the area
          />
        )}
        {ph && PersonalUserPhotos < 3 && key > 0 && (
          <BlurredImagePlaceholder uri={ph} />
        )}

        {ph !== null && PersonalUserPhotos >= 3 && PartnerProfile && (
          <Image
            className=" w-90 h-90 mb-5  rounded-full absolute bottom-2 left-2"
            source={Like}
          />
        )}
      </View>
      <View className="">
        {pr && (
          <View className={`bg-[#f3f3f3] border border-[#cacaca] p-4  rounded-lg`}>
            <Text
                style={{ fontSize: rf(1.8) }}
                className="text-gray-500">
              {pr.prompt}
            </Text>
            <Text
                style={{ fontSize: rf(2.4) }}
                className={`text-gray-900`}>{pr.answer}</Text>
          </View>
        )}
      </View>
    </View>
  );
}
