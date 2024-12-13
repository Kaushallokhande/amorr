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


export default function PersonalProfile() {
  const [curUser, setCurUser] = useState<any>(null); 
  const [profile, setProfile] = useState<any>(null);

  /*
  ========================================================================
                            IMPORTANT INSTRUCTION
  ========================================================================
    testProfile variable is built only for frontend testing,
    please remove this variable when finalizing the page,
    and replace "testProfile" with "profile" everywhere in the code.

    Changed on : 13-12-2024
    Changed By : Om Singh
  */
  const [testProfile, setTestProfile] = useState({
  questions: [
      {
          prompt: "Lorem ipsum dolor sit amet? ",
          answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ",
      },
      {
          prompt: "Lorem ipsum dolor sit amet? ",
          answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ",
      },
      {
          prompt: "Lorem ipsum dolor sit amet? ",
          answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ",
      },
  ],
  userPhotos: [AyushImage,AyushImage,AyushImage],
  });
  const navigation = useNavigation();
  const profilePhotos = [];

  useEffect(() => {
    const fetchProfileData = async () => {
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
      <View className="relative items-center">
        <CoverImage coverImage={profile.CoverImage || AyushImage} />
        <View className="absolute w-[100%] flex flex-row justify-between items-center p-3">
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
              <Icon name="edit" size={hp('3.5%')} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
              <Icon name="settings" size={hp('3.5%')} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
        <CircularProgressBar
          width={wp('60%')}
          progress={profile.profileCompletion || 60}
          ProfileImage={profile.profilePic || ProfileIcon}
        />
      </View>

      {/* Profile Description */}
      <View style={{ marginTop: -hp('4%') }} className="translate-y-12 p-3">
        <ProfileDescription PartnerProfile={false} user={profile} />
      </View>

      {/* Photo Gallery */}
      {testProfile.questions?.map((item: any, index: any) => (
        <PhotoGallery
          PartnerProfile={false}
          key={index}
          PersonalUserPhotos={3}
          ph={testProfile.userPhotos[index % testProfile.userPhotos.length]}
          pr={item}
        />
      ))}

      {/* Add Photo Button */}
      {profile.userPhotos?.length < 3 && (
        <View className="m-5 my-8 relative">
          <TouchableOpacity
            className="h-[280px] bg-inputBg2 flex items-center justify-center"
            style={{
                borderRadius: 15,
                width: wp('90%'),
                height: wp('90%'),
                borderWidth: 2,
                borderColor: 'black',
                borderStyle: 'dashed',
             }}>
             <View className="flex justify-center items-center bg-white p-4 rounded-full">
                <Icon name="add" size={50} color="black" />
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* Share Profile Button */}
      <TouchableOpacity className="p-3 border justify-center m-5 rounded-xl border-violet-600">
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
