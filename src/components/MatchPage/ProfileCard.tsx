// import { View, Text, ImageBackground, TouchableOpacity, Image } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import activityIcon from '../../../assets/activityBtn.png'
// import LinearGradient from 'react-native-linear-gradient'

// import locationIcon from '../../../assets/locationIcon.png'

// export default function ProfileCard({ partner }: any) {

//     const [curImg, setCurImg] = useState(0)

//     useEffect(() => {
//         const intervalId = setInterval(() => {
//             setCurImg((prev) => (prev + 1) % partner.images.length)
//         }, 4000)
//         return () => clearInterval(intervalId)
//     }, [partner.images])

//     function getAge(dob: any) {
//         const [day, month, year] = dob.split('/').map(Number);
//         const birthDate = new Date(year, month - 1, day);
//         const today = new Date();
//         let age = today.getFullYear() - birthDate.getFullYear();
//         const monthDifference = today.getMonth() - birthDate.getMonth();
//         if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
//             age--;
//         }
//         return age;
//     }

//     return (
//         <TouchableOpacity onPress={() => setCurImg((prev) => (prev + 1) % partner.images.length)} className="flex-1 mx-auto overflow-hidden rounded-[20px] w-[95%] h-[45vh] relative">
//             <ImageBackground className="w-full h-full" source={partner.images[curImg].src} resizeMode="cover">
//                 <View className="flex-1 flex-col justify-between">
//                     <View className="p-4 flex flex-row justify-around">
//                         {partner.images.map((img: any, index: any) => (
//                             <View
//                                 key={index}
//                                 className={` h-[10px] rounded-full transition-all ${curImg == index ? "bg-blueText" : "bg-[#ffffff75]"}`}
//                                 style={{ width: `${100 / Math.min(partner.images.length, 6) - 2}%` }}
//                             ></View>
//                         ))}
//                     </View>
//                     <TouchableOpacity className="LIKE_PROFILE absolute bottom-10 right-3 z-[5]">
//                         <View className="w-[60px] h-[60px] rounded-full bg-[#ffffff99] flex items-center justify-center">
//                             <Image className="object-contain" source={activityIcon} />
//                         </View>
//                     </TouchableOpacity>
//                     <LinearGradient
//                         className="h-[20%]"
//                         colors={['#00000095', 'transparent']}
//                         start={{ x: 0, y: 1 }}
//                         end={{ x: 0, y: 0 }}
//                     >
//                         <TouchableOpacity className="flex flex-row items-center gap-2 px-3">
//                             <Image className="w-[60px] h-[60px] rounded-full" source={partner.profileImg} />
//                             <View className="flex flex-row">
//                                 <View >
//                                     <Text className="font-bold text-[20px] text-white">
//                                         {partner.name}
//                                     </Text>
//                                     <Text className="text-[12px] text-white">
//                                         {partner.currLocation}
//                                     </Text>
//                                 </View>
//                                 <Text className="font-bold text-[20px] text-white mx-2">|</Text>
//                                 <Text className="font-bold text-[20px] text-white">{getAge(partner.dob)}</Text>
//                             </View>
//                         </TouchableOpacity>
//                         <View className="px-5 flex flex-col gap-2 mt-2">
//                             <Text className="text-[14px] text-inputBg2">{partner.bio}</Text>
//                         </View>
//                     </LinearGradient>
//                 </View>
//             </ImageBackground>
//         </TouchableOpacity>
//     )
// }

import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import activityIcon from '../../../assets/activityBtn.png';
import LinearGradient from 'react-native-linear-gradient';
import locationIcon from '../../../assets/locationIcon.png';
import callApi from '../../util/api'; // Import your callApi function
import {getCurUser} from '../../util/getUser';
import AsyncStorage from '@react-native-async-storage/async-storage';

<<<<<<< HEAD
export default function ProfileCard({partner}: any) {
  const [curImg, setCurImg] = useState(0);
  const [curUser, setCurUser] = useState({});
  //const [like,setlike]=useState('like');
  useEffect(() => {
    const getCurrentUser = () => {
      const user = getCurUser();
      setCurUser(user);
=======
export default function ProfileCard({ partner, navigation }: any) {
    const [curImg, setCurImg] = useState(0);
    const [curUser, setCurUser] = useState();

    useEffect(() => {
        const getCurrentUser = () => {
            const user = getCurUser();
            // console.log(user)
            setCurUser(user);
        }
        getCurrentUser(); 
        console.log(curUser?._j?._id + " bkcd"); 
    }, []);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurImg((prev) => (prev + 1) % partner.images.length);
        }, 4000);
        return () => clearInterval(intervalId);
    }, [partner.images]);

    function getAge(dob: any) {
        const [day, month, year] = dob.split('/').map(Number);
        const birthDate = new Date(year, month - 1, day);
        const today = new Date(); 
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDifference = today.getMonth() - birthDate.getMonth();
        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }

    // Function to handle liking a profile
    const likeProfile = async () => {
        const payload = {
            userId: curUser?._j?._id, // Pass the logged-in user's ID here
            targetUserId: partner._id, // The ID of the profile being liked
            action: "like"
        };
        console.log('User:', curUser);
        console.log('Liking profile:', payload);

        try {
            const result = await callApi('/swipe/like_dislike', payload, 'POST');
            if (result.ok) {
                console.log('Profile liked successfully:', result);
            }
            // console.log('Profile liked successfully:', result);
            // Handle any UI updates here, e.g., showing a notification
        } catch (error) {
            console.error('Error liking profile:', error);
        }
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
    };
    getCurrentUser();
    console.log(curUser._id + ' bkcd');
  }, []);

<<<<<<< HEAD
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurImg(prev => (prev + 1) % partner.images.length);
    }, 4000);
    return () => clearInterval(intervalId);
  }, [partner.images]);

  function getAge(dob: any) {
    const [day, month, year] = dob.split('/').map(Number);
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  }
  // Function to handle liking a profile
  const likeProfile = async () => {
    const payload = {
      userID: curUser?._id, // Pass the logged-in user's ID here
      targetUserId: partner._id, // The ID of the profile being liked
      action: 'like',
    };
    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result.ok) {
        console.log('Profile liked successfully:', result);
      }
      console.log('Profile liked successful ly:', result);
      // Handle any UI updates here, e.g., showing a notification
    } catch (error) {
      console.error('Error liking profile:', error);
    }
  };
  return (
    <TouchableOpacity
      onPress={() => setCurImg(prev => (prev + 1) % partner.images.length)}
      className="flex-1 mx-auto overflow-hidden rounded-[20px] w-[95%] h-[45vh] relative">
      <ImageBackground
        className="w-full h-full"
        source={partner.images[curImg].src}
        resizeMode="cover">
        <View className="flex-1 flex-col justify-between">
          <View className="p-4 flex flex-row justify-around">
            {partner.images.map((img, index) => (
              <View
                key={index}
                className={`h-[10px] rounded-full transition-all ${
                  curImg === index ? 'bg-blueText' : 'bg-[#ffffff75]'
                }`}
                style={{
                  width: `${100 / Math.min(partner.images.length, 6) - 2}%`,
                }} />
            ))}
          </View>
          <TouchableOpacity
            className="LIKE_PROFILE absolute bottom-10 right-3 z-[5]"
            onPress={likeProfile}>
            <View className="w-[60px] h-[60px] rounded-full bg-[#ffffff99] flex items-center justify-center">
              <Image className="object-contain" source={activityIcon} />
            </View>
          </TouchableOpacity>
          <LinearGradient
            className="h-[20%]"
            colors={['#00000095', 'transparent']}
            start={{x: 0, y: 1}}
            end={{x: 0, y: 0}}>
            <TouchableOpacity className="flex flex-row items-center gap-2 px-3">
              <Image
                className="w-[60px] h-[60px] rounded-full"
                source={partner.profileImg}
              />
              <View className="flex flex-row">
                <View>
                  <Text className="font-bold text-[20px] text-white">
                    {partner.name}
                  </Text>
                  <Text className="text-[12px] text-white">
                    {partner.currLocation}
                  </Text>
=======
    return (
        <TouchableOpacity onPress={() => setCurImg((prev) => (prev + 1) % partner.images.length)} className="flex-1 mx-auto overflow-hidden rounded-[20px] w-[95%] h-[45vh] relative">
            <ImageBackground className="w-full h-full" source={partner.images[curImg].src} resizeMode="cover">
                <View className="flex-1 flex-col justify-between">
                    <View className="p-4 flex flex-row justify-around">
                        {partner.images.map((img:any, index:any) => (
                            <View
                                key={index}
                                className={`h-[10px] rounded-full transition-all ${curImg === index ? 'bg-blueText' : 'bg-[#ffffff75]'}`}
                                style={{ width: `${100 / Math.min(partner.images.length, 6) - 2}%` }}
                            ></View>
                        ))}
                    </View>
                    <TouchableOpacity className="LIKE_PROFILE absolute bottom-10 right-3 z-[5]" onPress={likeProfile}>
                        <View className="w-[60px] h-[60px] rounded-full bg-[#ffffff99] flex items-center justify-center">
                            <Image className="object-contain" source={activityIcon} />
                        </View>
                    </TouchableOpacity>
                    <LinearGradient
                        className="h-[20%]"
                        colors={['#00000095', 'transparent']}
                        start={{ x: 0, y: 1 }}
                        end={{ x: 0, y: 0 }}
                    >
                        <TouchableOpacity className="flex flex-row items-center gap-2 px-3" onPress={() => navigation.navigate('OtherProfile', { profileId: partner._id })}>
                            <Image className="w-[60px] h-[60px] rounded-full" source={partner.profileImg} />
                            <View className="flex flex-row">
                                <View>
                                    <Text className="font-bold text-[20px] text-white">{partner.name}</Text>
                                    <Text className="text-[12px] text-white">{partner.currLocation}</Text>
                                </View>
                                <Text className="font-bold text-[20px] text-white mx-2">|</Text>
                                <Text className="font-bold text-[20px] text-white">{getAge(partner.dob)}</Text>
                            </View>
                        </TouchableOpacity>
                        <View className="px-5 flex flex-col gap-2 mt-2">
                            <Text className="text-[14px] text-inputBg2">{partner.bio}</Text>
                        </View>
                    </LinearGradient>
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
                </View>
                <Text className="font-bold text-[20px] text-white mx-2">|</Text>
                <Text className="font-bold text-[20px] text-white">
                  {getAge(partner.dob)}
                </Text>
              </View>
            </TouchableOpacity>
            <View className="px-5 flex flex-col gap-2 mt-2">
              <Text className="text-[14px] text-inputBg2">{partner.bio}</Text>
            </View>
          </LinearGradient>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}
