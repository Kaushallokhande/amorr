import React, {useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  Image,
  ImageBackground,
  Text,
  Alert,
} from 'react-native';
import AyushImage from '../../../assets/AyushProfile.png';
import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
import CoverImage from '../../components/ProfileSection/CoverImage';
import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfileIcon from '../../../assets/ProfileIcon.png';
import {TouchableOpacity} from 'react-native-gesture-handler';
import callApi from '../../util/api';
import {getCurUser} from '../../util/getUser';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function OtherProfile({route}: any) {
  const {profileId, isRequest} = route.params;
  console.log(profileId);
  const totalPhotos = 4;
  const [curUser, setCurUser] = useState<any>();
  const [user, setUser] = useState<any>();
  const [photos, setPhotos] = useState([AyushImage, AyushImage]);
  const [selectedInterest, setSelectedInterest] = useState([]);
  const [curProfile, setCurProfile] = useState<any>();
  const [curUserProfile, setCurUserProfile] = useState({});

  const navigation = useNavigation();

  const handleUpdateMatchStatus = async (status: 'accepted' | 'rejected') => {
    try {
      const payload = {
        profileId: curProfile._id,
        targetUserId: user?.profileID,
        newStatus: status,
      };

      const result = await callApi(
        '/swipe/update_match_status',
        payload,
        'PATCH',
      );

      if (result.statusCode === 200) {
        Alert.alert(
          'Success',
          `Request ${
            status === 'accepted' ? 'accepted' : 'rejected'
          } successfully!`,
        );
        navigation.goBack();
      } else {
        Alert.alert('Error', result.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Error updating request status:', error);
      Alert.alert('Error', 'Failed to update request. Please try again.');
    }
  };

  useEffect(() => {
    // Fetch current user's data
    const fetchCurUser = async () => {
      try {
        const user = await getCurUser();
        setUser(user);
      } catch (error) {
        console.error('Error fetching current user:', error);
      }
    };

    // Fetch partner profile data
    const fetchProfileData = async () => {
      console.log(profileId, 'profile ID \n\n\n\n\n\n\n\n\n\n\n...');
      try {
        console.log('fetch profile data try block start');
        const response = await callApi(
          `/profile/fetch/id`,
          {profileID: profileId},
          'POST',
        );
        console.log(response, '\n\nPROFILE RESP');
        if (response?.statusCode === 200) {
          setCurProfile(response?.data);
          console.log(curProfile, 'cur profile');
        } else {
          console.log('Error fetching profile:', response);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    const fetchUserProfileData = async () => {
      try {
        const response = await callApi(
          `/profile/fetch/id`,
          {profileID: user?.profileID},
          'POST',
        );
        if (response?.statusCode === 200) {
          setCurUserProfile(response?.data);
          console.log(curUserProfile, 'cur user profile');
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    // setUser(getCurUser());
    fetchCurUser();
    fetchProfileData();
    fetchUserProfileData();
  }, []);

  useEffect(() => {
    console.log('Updated curProfile:', curProfile);
  }, [curProfile]);

  const createOrGetChat = async () => {
    try {
      const response = await fetch(
        `http://10.0.2.2:8005/api/chat/${curProfile?.userID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'user-id': user._id, // Include logged-in user ID in headers
          },
        },
      );
      const result = await response.json();
      if (result.statusCode === 201 || result.statusCode === 200) {
        console.log('Chat created or retrieved successfully:', result.data);
        // Handle successful chat creation here (e.g., navigate to chat screen)
      } else {
        console.error('Failed to create or retrieve chat:', result.message);
      }
    } catch (error) {
      console.error('Error creating or retrieving chat:', error);
    }
  };

  const handleLike = async () => {
    const payload = {
      profileID: user?.profileID,
      targetUserId: profileId,
      action: 'like',
    };
    console.log(payload, 'like payload');
    console.log(user);

    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result.statusCode === 200) {
        console.log('Profile liked successfully:', result);
        // if (result.data.message === "matched") {
        //   createOrGetChat();
        // }
        navigation.navigate('HomeMatchPage');
      }
    } catch (error) {
      console.error('Error liking profile:', error);
    }
  };

  return (
    <ScrollView className="bg-white">
      {/* <View className="relative">
        <CoverImage coverImage={curProfile && curProfile?.userPhotos?.length > 0 ? curProfile?.userPhotos[0]?.url : "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"} />
        <ProfilePhoto  width={200} editable={false} ProfileImage={curProfile?.userPhotos?.length > 0 ? curProfile?.userPhotos[1]?.url : "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"} />
      </View> */}

      {isRequest && (
        <View>
          {/* Accept Button */}
          <TouchableOpacity
            onPress={() => handleUpdateMatchStatus('accepted')}
            style={{
              marginTop: hp('2%'),
              marginHorizontal: wp('5%'),
              marginBottom: wp('2%'),
            }}
            className="p-3 bg-violet-600 justify-center rounded-xl">
            <Text
              style={{fontSize: rf(2.2)}}
              className="text-white text-center">
              Accept Request
            </Text>
          </TouchableOpacity>

          {/* Reject Button */}
          <TouchableOpacity
            onPress={() => handleUpdateMatchStatus('rejected')}
            style={{
              marginHorizontal: wp('5%'),
              marginBottom: wp('5%'),
            }}
            className="p-3 border border-red-500 justify-center rounded-xl">
            <Text
              style={{fontSize: rf(2.2)}}
              className="text-red-500 text-center">
              Reject Request
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <View className="relative items-center">
        <LinearGradient
          style={{zIndex: 2, height: hp('12%'), marginBottom: -hp('12%')}}
          className="w-full"
          colors={['#00000099', '#00000000']}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}></LinearGradient>
        <CoverImage coverImage={AyushImage} />

        <View
          style={{zIndex: 2}}
          className="absolute w-[100%] flex flex-row justify-between items-center p-3">
          <View className="flex flex-row items-center">
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
              <Icon name="chevron-left" size={hp('4%')} color="#FFF" />
            </TouchableOpacity>
          </View>
          <View
            style={{gap: wp('6%')}}
            className="flex m-2 w-[25%] justify-end flex-row">
            <TouchableOpacity>
              <Icon name="more-vert" size={hp('3.5%')} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        <CircularProgressBar
          width={wp('50%')}
          progress={40}
          ProfileImage={ProfileIcon}
        />
      </View>

      <View className="m-2">
        <ProfileDescription
          user={curProfile}
          curUserProfile={curUserProfile}
          PartnerProfile={true}
        />
      </View>

      {/* Render PhotoGallery for each photo */}
      {curProfile?.userPhotos?.length > curProfile?.promptsAnswers?.length
        ? curProfile?.userPhotos?.map((photo: any, index: any) => (
            <PhotoGallery
              PersonalUserPhotos={curProfile?.userPhotos.length}
              PartnerProfile={false}
              key={index}
              ph={photo.url}
              pr={curProfile.promptsAnswers[index]}
              profileId={curProfile.profileID}
            />
          ))
        : curProfile?.promptsAnswers?.map((prompt: any, index: any) => (
            <PhotoGallery
              PersonalUserPhotos={curProfile?.userPhotos.length}
              PartnerProfile={false}
              key={index}
              ph={curProfile?.userPhotos[index]?.url}
              pr={prompt}
              profileId={curProfile.profileID}
            />
          ))}

      {/* Share Profile Button */}
      <TouchableOpacity
        style={{
          marginTop: hp('2%'),
          marginHorizontal: wp('5%'),
          marginBottom: wp('5%'),
        }}
        className="p-3 border justify-center rounded-xl border-violet-600">
        <Text
          style={{fontSize: rf(2.2)}}
          className="text-violet-600 text-center">
          Recommend them to a friend!
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// import React, { useEffect, useState } from 'react';
// import { View, ScrollView, Image, ImageBackground, Text } from 'react-native';
// import AyushImage from '../../../assets/AyushProfile.png';
// import PhotoGallery from '../../components/ProfileSection/PhotoGallery';
// import CoverImage from '../../components/ProfileSection/CoverImage';
// import ProfileDescription from '../../components/ProfileSection/ProfileDescription';
// import CircularProgressBar from '../../components/CirularProgressBar';
// import ProfileIcon from '../../../assets/ProfileIcon.png';
// import PhotoPicker from '../../components/ProfileSection/PhotoPicker';
// import ProfilePhoto from '../../components/ProfilePhoto';
// import BlurredPhoto from '../../../assets/BlurredPhoto.png'
// import activityIcon from '../../../assets/activityBtn.png';
// import CompatibilityScore from '../../components/ProfileSection/CompatibilityScore';
// import { TouchableOpacity } from 'react-native-gesture-handler';
// import { BlurView } from '@react-native-community/blur';
// import callApi from '../../util/api';
// import { getCurUser } from '../../util/getUser';
// import { useNavigation } from '@react-navigation/native';

// export default function OtherProfile({ route }: any) {
//   const { profileId } = route.params;
//   console.log(profileId);
//   const totalPhotos = 4;
//   const [curUser, setCurUser] = useState<any>();
//   const [user, setUser] = useState<any>();
//   const [photos, setPhotos] = useState([AyushImage, AyushImage]);
//   const [selectedInterest, setSelectedInterest] = useState([]);
//   const [curProfile, setCurProfile] = useState<any>();
//   const [curUserProfile, setCurUserProfile] = useState({});

//   const navigation = useNavigation();

//   useEffect(() => {
//     // Fetch current user's data
//     const fetchCurUser = async () => {
//       try {
//         const userr = await getCurUser();
//         setUser(userr);
//       } catch (error) {
//         console.error('Error fetching current user:', error);
//       }
//     };

//     // Fetch partner profile data
//     const fetchProfileData = async () => {
//       console.log(profileId, "profile ID \n\n\n\n\n\n\n\n\n\n\n...");
//       try {
//         console.log("fetch profile data try block start")
//         const response = await callApi(`/profile/fetch/id`, { profileID: profileId }, 'POST');
//         console.log(response, "\n\nPROFILE RESP")
//         if (response?.statusCode === 200) {
//           setCurProfile(response?.data);
//           console.log(curProfile, "cur profile");
//         }
//         else {
//           console.log("Error fetching profile:", response);
//         }
//       } catch (error) {
//         console.error('Error fetching profile:', error);
//       }
//     };

//     const fetchUserProfileData = async () => {
//       try {
//         const response = await callApi(`/profile/fetch/id`, { profileID: user?.profileID }, 'POST');
//         if (response?.statusCode === 200) {
//           setCurUserProfile(response?.data);
//           console.log(curUserProfile, "cur user profile");
//         }
//       } catch (error) {
//         console.error('Error fetching profile:', error);
//       }
//     };

//     // setUser(getCurUser());
//     fetchCurUser();
//     console.log("\n\n\n", user, "USER\n\n\n");
//     fetchUserProfileData();
//     fetchProfileData();

//     console.log(user?.profileID, "\n\n\nprofile ID \n\n\n\n...");
//   }, []);

//   useEffect(() => {
//     console.log("Updated curProfile:", curProfile);
//   }, [curProfile]);

//   const createOrGetChat = async () => {
//     try {
//       const response = await fetch(`http://10.0.2.2:8005/api/chat/${curProfile?.userID}`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'user-id': user._id,  // Include logged-in user ID in headers
//         },
//       });
//       const result = await response.json();
//       if (result.statusCode === 201 || result.statusCode === 200) {
//         console.log('Chat created or retrieved successfully:', result.data);
//         // Handle successful chat creation here (e.g., navigate to chat screen)
//       } else {
//         console.error('Failed to create or retrieve chat:', result.message);
//       }
//     } catch (error) {
//       console.error('Error creating or retrieving chat:', error);
//     }
//   };

//   const handleLike = async () => {
//     const payload = {
//       profileID: user?._j?.profileID,
//       targetUserId: profileId,
//       action: "like"
//     };
//     console.log(payload, "like payload");
//     console.log(user)

//     try {
//       const result = await callApi('/swipe/like_dislike', payload, 'POST')
//       if (result.statusCode === 200) {
//         console.log('Profile liked successfully:', result);
//         if (result.data.message === "matched") {
//           createOrGetChat();
//         }
//         navigation.navigate("HomeMatchPage");
//       }
//     } catch (error) {
//       console.error('Error liking profile:', error);
//     }
//   };

//   return (
//     <ScrollView className="bg-white">
//       <View className="relative">
//         {/* <CoverImage coverImage={curProfile && curProfile?.userPhotos?.length > 0 ? curProfile?.userPhotos[0]?.url : "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"} />
//         <ProfilePhoto width={"200px"} editable={false} ProfileImage={curProfile?.userPhotos?.length > 0 ? curProfile?.userPhotos[1]?.url : "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"} /> */}
//         {/* <CoverImage
//           coverImage={
//             curProfile?.userPhotos?.[0]?.url || "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"
//           }
//         /> */}
//         {/* <ProfilePhoto
//           width={200} // Ensure this is a valid number
//           editable={false}
//           ProfileImage={
//             curProfile?.userPhotos?.[1]?.url || "https://amorr.b-cdn.net/amorr/assets/BlurredPhoto.png"
//           }
//         /> */}
//       </View>

//       <View className="translate-y-12 m-2">
//         <ProfileDescription user={curProfile} curUserProfile={curUserProfile} PartnerProfile={true} />
//       </View>

//       {/* Render PhotoGallery for each photo */}
//       {curProfile?.userPhotos?.length > curProfile?.promptsAnswers?.length ? (
//         curProfile?.userPhotos?.map((photo: any, index: any) => (
//           <PhotoGallery
//             PersonalUserPhotos={curProfile?.userPhotos.length}
//             PartnerProfile={false}
//             keyy={index}
//             ph={photo.url}
//             pr={curProfile.promptsAnswers[index]}
//             profileId={curProfile.profileID}
//           />
//         ))
//       ) : (
//         curProfile?.promptsAnswers?.map((prompt: any, index: any) => (
//           <PhotoGallery
//             PersonalUserPhotos={curProfile?.userPhotos.length}
//             PartnerProfile={false}
//             keyy={index}
//             ph={curProfile?.userPhotos[index]?.url}
//             pr={prompt}
//             profileId={curProfile.profileID}
//           />
//         ))
//       )
//       }

//       <Text className="text-[#999] text-center mb-4">
//         Joined Amorr on 30th May 2024
//       </Text>
//       <View className="flex-row items-center justify-around m-8">
//         <View>
//           <TouchableOpacity
//             onPress={() => handleLike()}
//           >
//             <Image className="object-contain w-12" source={{ uri: "https://amorr.b-cdn.net/amorr/assets/activityBtn.png" }} />
//           </TouchableOpacity>
//         </View>
//         <View>

//         </View>
//       </View>
//     </ScrollView>
//   );
// }
