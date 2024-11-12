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
import { View, ScrollView, Image, ImageBackground, Text } from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import PhotoPicker from '../../components/ProfileSection/PhotoPicker';
import ProfilePhoto from '../../components/ProfilePhoto';
import BlurredPhoto from '../../../assets/BlurredPhoto.png'
import activityIcon from '../../../assets/activityBtn.png';
import CompatibilityScore from '../../components/ProfileSection/CompatibilityScore';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { BlurView } from '@react-native-community/blur';
import callApi from '../../util/api';
import { getCurUser } from '../../util/getUser';

export default function OtherProfile({ coverImage, PersonalProfile, MyTotalPhotos, route }: any) {
  const { profileId } = route.params;
  const totalPhotos = 4;
  const [curUser, setCurUser] = useState<any>();
  const [user, setUser] = useState<any>();
  const [photos, setPhotos] = useState([AyushImage, AyushImage]);
  const [selectedInterest, setSelectedInterest] = useState([]);
  const [curProfile, setCurProfile] = useState({});

  const ProfileImage = PersonalProfile ? PersonalProfile : ProfileIcon;

  useEffect(() => {
    setUser(getCurUser());
    console.log(user, "userwa");
  },[])

  useEffect(() => {
    const getUserName = async (id: any) => {
      console.log("call")
      try {
        const response = await callApi(`/auth/get_user`, { userId: id }, 'POST');
        if (response?.statusCode === 200) {
          console.log(response?.data, "user");
          setCurUser(response?.data);
        }
      } catch (error) {
        console.error('Error making API request:', error, "h")
        throw error;
      }
    }
    getUserName(curProfile?.userID);
  }, [curProfile]);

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

  // const handleAccept = async () => {
  //   console.log('Accept button clicked');
  //   try {
  //     const payload = {
  //       profileId: curUser?._j?.profileID,
  //       targetUserId: profileId,
  //       newStatus: "accepted"
  //     };
  //     const response = await callApi('/swipe/update_match_status', payload, 'POST');
  //     if (response.statusCode === 200) {
  //       console.log(response.data);
  //     }
  //   } catch (error) {
  //     console.error('Error making API request:', error);
  //   }
  // }

  const handleLike = async () => {
    const payload = {
      profileID: user?._j?.profileID, // Pass the logged-in user's ID here
      targetUserId: profileId, // The ID of the profile being liked
      action: "like"
    };
    console.log(payload, "like payload");
    console.log(user)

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
    <ScrollView className="bg-white">
      <View className="relative">
        <CoverImage coverImage={coverImage} />
        <ProfilePhoto width={200} editable={false} ProfileImage={AyushImage} />
      </View>

      <View className="translate-y-12 m-2">
        <ProfileDescription user={curProfile} userr={curUser} />
      </View>

<<<<<<< HEAD
   
      {Array.from({length: maxLength}).map((_, index) => {
       
=======
      {/* Render PhotoGallery for each photo */}
      {Array.from({ length: maxLength }).map((_, index) => {
        // Use BlurredPhoto based on conditions
>>>>>>> 0f3d552ee9b011bcff6ba3d839357d8ad3cdcfe8
        const displayImage = index < photos.length ? photos[index] : null;
        const displayPr = pr[index] || { prompt: '', answer: '' };

        return (
          <View key={index} className="relative">
            <View>
              <PhotoGallery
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
      <View className="flex-row items-center justify-around m-8">
        <View>
          <TouchableOpacity
            onPress={() => handleLike()}
          >
            <Image className="object-contain" source={activityIcon} />
          </TouchableOpacity>
        </View>
        <View>

        </View>
      </View>
    </ScrollView>
  );
}
