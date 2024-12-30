import React, {useCallback, useEffect, useState} from 'react';
import {View, ScrollView, Text, Alert} from 'react-native';
import CoverImage from '../../components/ProfileSection/CoverImage';
import EditPreferences from '../../components/ProfileSection/EditPreferences';
import AyushImage from '../../../assets/AyushProfile.png';
import ProfilePhoto from '../../components/ProfilePhoto';
import BottomToUpSlider from '../../components/ProfileSection/BottomToUpSlider';
import Icon from 'react-native-vector-icons/Entypo';
import {Button} from 'react-native-paper';
import callApi from '../../util/api';
import {getCurUser} from '../../util/getUser';
import EditableCoverImage from './EditableCoverImage';
import {useNavigation} from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { useToast } from "react-native-toast-notifications";
import BottomModal from '../../components/BottomModal';

export default function EditProfile() {
  const toast = useToast();
  const navigation = useNavigation();
  const [curUser, setCurUser] = useState<any>(null);
  const [finalData, setFinalData] = useState<any>(null);
  const [selectedImages, setSelectedImages] = useState<any[]>([]);
  const [temp, setTemp] = useState({
    field: '',
    options: [],
  });
  useEffect(() => {
    const fetchProfieData = async () => {
      console.log('Fetching profile data...');
      try {
        const user = await getCurUser();
        setCurUser(user);
        if (user?.profileID) {
          const response = await callApi(
            '/profile/fetch/id',
            {profileID: user.profileID},
            'POST',
          );
          if (response?.statusCode === 200) {
            console.log('resopnse', response?.data);
            setFinalData(response?.data);
            // console.log('Profile', profile);
          } else {
            console.error('Failed to fetch profile', response?.message);
          }
        }
      } catch (error) {
        console.error('Error fetching profile data', error);
      }
    };
    fetchProfieData();
  }, []);

  // const [finalData, setFinalData] = useState({
  //   userID: profile?._id || '6714ea297edf4246c3e6f4cb',
  //   profileVerify: 'false',
  //   profilePic: {
  //     url: AyushImage,
  //     label: 'Profile Image',
  //   },
  //   userName: profile?.userName,
  //   coverPic: profile?.coverPic,
  //   bio: profile?.bio,
  //   gender: profile?.gender,
  //   lookingFor: profile?.lookingFor,
  //   location: profile?.location,
  //   dob: profile?.dob,
  //   height: profile?.height,
  //   relationshipPreference: profile?.relationshipPreference,
  //   education: profile?.org,
  //   userPhotos: profile?.userPhotos,
  //   promptsAnswers: profile?.promptsAnswers || [
  //     {
  //       _id: '6755f26e5fcfa0b0d98b3130',
  //       ans: 'Coding karta rahta hu',
  //       prompt: 'Favorite Way To Spend A Weekend?',
  //     },
  //     {
  //       _id: '6755f26e5fcfa0b0d98b3131',
  //       ans: 'Eye contact!',
  //       prompt: 'The Best Part Of A First Date?',
  //     },
  //     {
  //       _id: '6755f26e5fcfa0b0d98b3132',
  //       ans: 'Coding hai bhaai alwz',
  //       prompt: 'One Hobby I Could Never Give Up Is...',
  //     },
  //   ],
  //   smoke: '',
  //   religion: '',
  //   pet: '',
  //   alcohol: '',
  //   gym: '',
  //   wheather: '',
  //   interests: [],
  //   language: [],
  // });
  // console.log('finaldata', finalData.userName);
  const [status, setStatus] = useState(false);

  const handleChildData = useCallback((field, options) => {
    console.log(field + options);
    setTemp({field: field, options: options});
    setStatus(true);
  }, []);
  // console.log(finalData.profilePic);
  const FinalSave = async () => {
    console.log(finalData);
    try {
      const response = await callApi('/profile/update', finalData, 'POST');
      console.log(response);
      if (response.statusCode === 200) {
        console.log('User updated successfully');
        toast.show("Profile updated successfully", {
          type: "success",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      } else {
        toast.show("Could not update profile", {
          type: "danger",
          placement: "bottom",
          duration: 2000,
          offset: 30,
          animationType: "slide-in",
        });
      }
    } catch (error) {
      console.error('Error making API request:', error);
      toast.show("An error occurred while updating your profile", {
        type: "danger",
        placement: "bottom",
        duration: 2000,
        offset: 30,
        animationType: "slide-in",
      });
    }
  };

  if (!curUser || !finalData) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Loading...</Text>
      </View>
    );
  }
  return (
    <View>
      <ScrollView>
        <View className="flex flex-row justify-between items-center pt-5 pl-5">
          <Icon name="cross" color={'#000'} size={hp('4%')} onPress={() => navigation.goBack()} />
          <Text 
            style={{ fontSize: rf(2.7) }}
            className="text-defaultText font-bold text-2xl ml-6">
            Edit Profile
          </Text>
          <Button onPress={() => FinalSave()} className="w-20">
            <Text 
              style={{ fontSize: rf(2) }}
              className="mr-0">Save</Text>
          </Button>
        </View>

        <Text 
            style={{ fontSize: rf(1.7) }}
            className="text-lightGrayText mb-2 text-center">
          Lorem ipsum dolor sit amet consectetur
        </Text>

        <EditableCoverImage
          coverImage={finalData?.userPhotos[0]?.url}
          finalData={finalData}
          setFinalData={setFinalData}
        />
        <View className="mb-16">
          <ProfilePhoto
            width={200}
            finalData={finalData}
            setFinalData={setFinalData}
            editable={true}
          />
        </View>
        <EditPreferences
          finalData={finalData}
          setFinalData={setFinalData}
          handleChildData={handleChildData}
        />
        {status && (
          <BottomModal
            finalData={finalData}
            setFinalData={setFinalData}
            sliderContent={temp}
            setStatus={() => setStatus(false)}
          />
        )}
        <Text 
            style={{ fontSize: rf(1.7) }}
            className="text-defaultText">Joined On 23rd September,2024</Text>
      </ScrollView>
    </View>
  );
}
