// import React, { useEffect, useState } from 'react';
// import { View, ScrollView, Image, Text } from 'react-native';
// import AyushImage from '../../../assets/AyushProfile.png';
// import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
// import CoverImage from '../../components/ProfileSection/CoverImage';
// import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
// import CircularProgressBar from '../../components/CirularProgressBar';
// import ProfileIcon from '../../../assets/ProfileIcon.png';
// import PhotoPicker from '../../components/ProfileSection/PhotoPicker';
// import ProfilePhoto from '../../components/ProfilePhoto';
// import BlurredPhoto from '../../../assets/BlurredPhoto.png'
// import CompatibilityScore from '../../components/ProfileSection/CompatibilityScore';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import callApi from '../../util/api';
// import { getCurUser } from '../../util/getUser';

// export default function OtherProfile({ coverImage, PersonalProfile, MyTotalPhotos, route }: any) {
//   // Manage state for the photos arrayc
//   const { profileId } = route.params;
//   const totalPhotos = 4;
//   const [curUser, setCurUser] = useState(getCurUser());
//   const [photos, setPhotos] = useState([AyushImage, AyushImage]);
//   const [selectedInterest, setSelectedInterest] = useState([]);
//   const [curProfile, setCurProfile] = useState({});

//   const ProfileImage = PersonalProfile ? PersonalProfile : ProfileIcon;

//   useEffect(() => {
//     console.log(profileId + " other profile");
//     const getProfile = async () => {
//       try {
//         const response = await callApi(`/profile/fetch/id`, { profileID: profileId }, 'POST');
//         if (response?.statusCode === 200) {
//           setCurProfile(response?.data);
//         }
//       } catch (error) {
//         console.error('Error making API request:', error);
//         throw error;
//       }
//     }
//     getProfile();
//     console.log(curProfile);
//   }, [profileId]);

//   const pr = [
//     {
//       prompt: 'What is the capital of France?',
//       answer: 'Paris',
//     },
//     {
//       prompt: 'What is 2 + 2?',
//       answer: '4',
//     },
//     {
//       prompt: 'What color is the sky?',
//       answer: 'Blue',
//     },
//   ];
//   return (
//     <ScrollView className="bg-white">
//       <View className="relative">
//         <CoverImage coverImage={coverImage} />
//         <ProfilePhoto width={200} editable={false} ProfileImage={AyushImage} />
//       </View>

//       <View className="translate-y-12 m-2">
//         <ProfileDescription user={curProfile} />
//       </View>

//       {/* Render PhotoGallery for each photo */}
//       {photos.map((item, index) => {
//         // Use BlurredPhoto based on conditions
//         const displayImage = index >= 1 && totalPhotos < 3 ? BlurredPhoto : item;

//         return (
//           <View key={index} className="relative">
//             <View>
//               <PhotoGallery ph={displayImage} pr={pr[index]} profileId={profileId} curUser={curUser} />
//             </View>
//           </View>
//         );
//       })}
//       {/* <TouchableOpacity className='border p-3 m-4 rounded-xl border-[#5108C4]'>
//       <Text className='text-defaultText text-center text-[#5108C4]'>Recommend Them to a friend</Text>
//       </TouchableOpacity> */}
//       <Text className='text-[#999] text-center mb-4'>Joined Amorr on 30th May 2024</Text>
//     </ScrollView>
//   );
// }


import React, { useEffect, useState } from 'react';
import { View, ScrollView, Image,ImageBackground, Text } from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import PhotoPicker from '../../components/ProfileSection/PhotoPicker';
import ProfilePhoto from '../../components/ProfilePhoto';
import BlurredPhoto from '../../../assets/BlurredPhoto.png'
import CompatibilityScore from '../../components/ProfileSection/CompatibilityScore';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { BlurView } from '@react-native-community/blur';
import callApi from '../../util/api';
import { getCurUser } from '../../util/getUser';

export default function OtherProfile({ coverImage, PersonalProfile, MyTotalPhotos, route }: any) {
  const {profileId} = route.params;
  const totalPhotos = 4;
  const [curUser, setCurUser] = useState(getCurUser());
  const [photos, setPhotos] = useState([AyushImage, AyushImage]);
  const [selectedInterest, setSelectedInterest] = useState([]);
  const [curProfile, setCurProfile] = useState({});

  const ProfileImage = PersonalProfile ? PersonalProfile : ProfileIcon;

  useEffect(() => {
    console.log(profileId + " other profile");
    const getProfile = async () => {
      try {
        const response = await callApi(`/profile/fetch/id`, { profileID: profileId }, 'POST');
        if (response?.statusCode === 200) {
          setCurProfile(response?.data);
        }
      } catch (error) {
        console.error('Error making API request:', error);
        throw error;
      }
    }
    getProfile();
    console.log(curProfile);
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

  // Calculate the maximum length between the photos and pr arrays
  const maxLength = Math.max(photos.length, pr.length);

  return (
    <ScrollView className="bg-white">
      <View className="relative">
        <CoverImage coverImage={coverImage} />
        <ProfilePhoto width={200} editable={false} ProfileImage={AyushImage} />
      </View>

      <View className="translate-y-12 m-2">
        <ProfileDescription user={curProfile} />
      </View>

      {/* Render PhotoGallery for each photo */}
      {Array.from({length: maxLength}).map((_, index) => {
        // Use BlurredPhoto based on conditions
        const displayImage = index < photos.length ? photos[index] : null;
        const displayPr = pr[index] || {prompt: '', answer: ''};

        return (
          <View key={index} className="relative">
            <View>
              <PhotoGallery
                key={index}
                PersonalUserPhotos={2}
                ph={displayImage}
                pr={displayPr}
                profileId={profileId}
                curUser={curUser}
                PartnerProfile={true}
              />
            </View>
          </View>
        );
      })}

      {/* <TouchableOpacity className='border p-3 m-4 rounded-xl border-[#5108C4]'>
      <Text className='text-defaultText text-center text-[#5108C4]'>Recommend Them to a friend</Text>
      </TouchableOpacity> */}
      <Text className="text-[#999] text-center mb-4">
        Joined Amorr on 30th May 2024
      </Text>
    </ScrollView>
  );
}
