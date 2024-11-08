// import { View, Text, ImageBackground, TouchableOpacity, Image, Animated, PanResponder, StyleSheet, Dimensions } from 'react-native';
// import React, { useEffect, useState, useRef } from 'react';
// import activityIcon from '../../../assets/activityBtn.png';
// import LinearGradient from 'react-native-linear-gradient';
// import callApi from '../../util/api'; // Import your callApi function
// import { getCurUser } from '../../util/getUser';
// import { useNavigation } from '@react-navigation/native';
// import getProfile from '../../util/getProfile';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const SWIPE_THRESHOLD = SCREEN_WIDTH / 3;

// export default function ProfileCard({ partn }: any) {
//   const navigation = useNavigation();
//   const [partner, setPartner] = useState();
//   const [curImg, setCurImg] = useState(0);
//   const [curUser, setCurUser] = useState(getCurUser());
//   const [popupText, setPopupText] = useState('');

//   const position = useRef(new Animated.ValueXY()).current;

//   useEffect(() => {
//     const getPartnerProfile = async () => {
//       try {
//         const partnerProfile = await getProfile(partn.profileID);
//         setPartner(partnerProfile);
//       } catch (error) {
//         console.error('Error fetching partner profile:', error);
//       }
//     };

//     getPartnerProfile();
//   }, []);

//   useEffect(() => {
//     const getCurrentUser = () => {
//       const user = getCurUser();
//       setCurUser(user);
//     };
//     getCurrentUser();
//   }, []);

//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       setCurImg(prev => (prev + 1) % partner?.userPhotos.length);
//     }, 4000);
//     return () => clearInterval(intervalId);
//   }, [partner?.userPhotos]);

//   function getAge(dob: any) {
//     const [day, month, year] = dob?.split('/').map(Number);
//     const birthDate = new Date(year, month - 1, day);
//     const today = new Date();
//     let age = today.getFullYear() - birthDate.getFullYear();
//     const monthDifference = today.getMonth() - birthDate.getMonth();
//     if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
//       age--;
//     }
//     return age;
//   }


//   const panResponder = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onPanResponderMove: Animated.event(
//         [
//           null,
//           { dx: position.x }
//         ],
//         { useNativeDriver: false }
//       ),
//       onPanResponderRelease: (e, gestureState) => {
//         if (gestureState.dx > SWIPE_THRESHOLD) {
//           // Swiped right
//           likeProfile();
//           // console.log("like swiped")
//         } else if (gestureState.dx < -SWIPE_THRESHOLD) {
//           // Swiped left
//           dislikeProfile();
//         } else {
//           // Reset position if not swiped far enough
//           resetPosition();
//         }
//       },
//     })
//   ).current;

//   const resetPosition = () => {
//     Animated.spring(position, {
//       toValue: { x: 0, y: 0 },
//       useNativeDriver: false,
//     }).start();
//   };

//   const showPopup = (text: string) => {
//     setPopupText(text);
//     setTimeout(() => setPopupText(''), 1000);
//   };

//   const likeProfile = async () => {
//     showPopup('Liked');
//     if (!curUser?._j?.profileID || !partner._id) {
//       console.error("Missing required IDs:", {
//         profileId: curUser?._j?.profileID,
//         targetUserId: partner._id,
//       });
//       return;
//     }
//     const payload = {
//       profileID: curUser?._j?.profileID, // Pass the logged-in user's ID here
//       targetUserId: partner?._id, // The ID of the profile being liked
//       action: "like"
//     };
//     try {
//       const result = await callApi('/swipe/like_dislike', payload, 'POST');
//       if (result && result.statusCode === 200) {
//         console.log('Profile liked successfully:', result);
//       } else {
//         console.error('Unexpected status code or response:', result);
//       }
//     } catch (error) {
//       console.error('Error liking profile:', error);
//     } finally {
//       resetPosition();
//       console.log("like over");
//     }
//   };


//   // Function to handle disliking a profile
//   const dislikeProfile = async () => {
//     showPopup('Disliked');
//     const payload = {
//       profileId: curUser?._j?.profileID, // Pass the logged-in user's ID here
//       targetUserId: partner.profileID, // The ID of the profile being disliked
//       action: "dislike"
//     };

//     try {
//       const result = await callApi('/swipe/like_dislike', payload, 'POST');
//       if (result.ok) {
//         console.log('Profile disliked successfully:', result);
//       }
//     } catch (error) {
//       console.error('Error disliking profile:', error);
//     } finally {
//       resetPosition();
//     }
//   };

//   return (
//     <View>
//       {popupText ? (
//         <View style={styles.popupContainer}>
//           <Text style={styles.popupText}>{popupText}</Text>
//         </View>
//       ) : null}
//       <Animated.View
//         {...panResponder.panHandlers}
//         style={[position.getLayout(), styles.cardContainer]}
//       >
//         <View onPress={() => setCurImg((prev) => (prev + 1) % partner?.userPhotos.length)} className="flex-1 mx-auto overflow-hidden rounded-[20px] w-[95%] h-[45vh] relative">
//           <ImageBackground className="w-full h-full" source={partner?.userPhotos[curImg].src} resizeMode="cover">
//             <View className="flex-1 flex-col justify-between">
//               <View className="p-4 flex flex-row justify-around">
//                 {partner?.userPhotos.map((img: any, index: any) => (
//                   <View
//                     key={index}
//                     className={`h-[10px] rounded-full transition-all ${curImg === index ? 'bg-blueText' : 'bg-[#ffffff75]'}`}
//                     style={{ width: `${100 / Math.min(partner?.userPhotos.length, 6) - 2}%` }}
//                   ></View>
//                 ))}
//               </View>
//               <TouchableOpacity className="LIKE_PROFILE absolute bottom-10 right-3 z-[5]" onPress={likeProfile}>
//                 <View className="w-[60px] h-[60px] rounded-full bg-[#ffffff99] flex items-center justify-center">
//                   <Image className="object-contain" source={activityIcon} />
//                 </View>
//               </TouchableOpacity>
//               <LinearGradient
//                 className="h-[20%]"
//                 colors={['#00000095', 'transparent']}
//                 start={{ x: 0, y: 1 }}
//                 end={{ x: 0, y: 0 }} 
//               >
//                 <TouchableOpacity className="flex flex-row items-center gap-2 px-3" onPress={() => navigation.navigate('OtherProfile', { profileId: partner?.profileID })}>
//                   <Image className="w-[60px] h-[60px] rounded-full" source={partner?.profilePic} />
//                   <View className="flex flex-row">
//                     <View>
//                       <Text className="font-bold text-[20px] text-white">{partner?.userName}</Text>
//                       <Text className="text-[12px] text-white">{partner?.location}</Text>
//                     </View>
//                     <Text className="font-bold text-[20px] text-white mx-2">|</Text>
//                     <Text className="font-bold text-[20px] text-white">{getAge(partner?.dob)}</Text>
//                   </View>
//                 </TouchableOpacity>
//                 <View className="px-5 flex flex-col gap-2 mt-2">
//                   <Text className="text-[14px] text-inputBg2">{partner?.bio}</Text>
//                 </View>
//               </LinearGradient>
//             </View>
//           </ImageBackground>
//         </View>
//       </Animated.View>
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   cardContainer: {
//     width: '95%',
//     height: '45vh',
//     borderRadius: 20,
//     alignSelf: 'center',
//     overflow: 'hidden',
//   },
//   popupContainer: {
//     position: 'absolute',
//     top: 50,
//     left: 0,
//     right: 0,
//     zIndex: 10,
//     alignItems: 'center',
//   },
//   popupText: {
//     fontSize: 20,
//     color: 'white',
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     padding: 10,
//     borderRadius: 5,
//   },
// });



import { View, Text, ImageBackground, TouchableOpacity, Image, Animated, PanResponder, StyleSheet, Dimensions } from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import activityIcon from '../../../assets/activityBtn.png';
import LinearGradient from 'react-native-linear-gradient';
import callApi from '../../util/api'; // Import your callApi function
import { getCurUser } from '../../util/getUser';
import { useNavigation } from '@react-navigation/native';
import getProfile from '../../util/getProfile';
import defaultProfile from '../../../assets/partner1.jpeg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH / 3;

export default function ProfileCard({ partn }: any) {
  const navigation = useNavigation();
  const [partner, setPartner] = useState(null); // Initialize with null
  const [curImg, setCurImg] = useState(0);
  const [curUser, setCurUser] = useState(getCurUser());
  const [popupText, setPopupText] = useState('');

  const position = useRef(new Animated.ValueXY()).current;

  useEffect(() => {
    const getPartnerProfile = async () => {
      // try {
      //   const partnerProfile = await getProfile(partn.profileID);
      //   setPartner(partnerProfile);
      // } catch (error) {
      //   console.error('Error fetching partner profile:', error);
      // }
      console.log(partn)
      try {
        const response = await callApi(`/profile/fetch/id`, { profileID: partn }, 'POST');
        if (response?.statusCode === 200) {
            setPartner(response?.data);
            console.log(partner)
        }
    } catch (error) {
        console.error('Error making API request:', error);
        throw error;
    }
    };

    getPartnerProfile();
  }, [partn]);

  useEffect(() => {
    const getCurrentUser = () => {
      const user = getCurUser();
      setCurUser(user);
    };
    getCurrentUser();
  }, []);

  useEffect(() => {
    if (partner && partner.userPhotos && partner.userPhotos.length > 0) {
      const intervalId = setInterval(() => {
        setCurImg(prev => (prev + 1) % partner.userPhotos.length);
      }, 4000);
      return () => clearInterval(intervalId);
    }
  }, [partner]);

  function getAge(dob: Date) {
    const birthDate = new Date(dob);
    const today = new Date();
  
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();
  
    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age--;
    }
  
    return age;
  }
  

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event(
        [
          null,
          { dx: position.x }
        ],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (e, gestureState) => {
        if (gestureState.dx > SWIPE_THRESHOLD) {
          // Swiped right
          likeProfile();
        } else if (gestureState.dx < -SWIPE_THRESHOLD) {
          // Swiped left
          dislikeProfile();
        } else {
          // Reset position if not swiped far enough
          resetPosition();
        }
      },
    })
  ).current;

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const showPopup = (text: string) => {
    setPopupText(text);
    setTimeout(() => setPopupText(''), 1000);
  };

  const likeProfile = async () => {
    showPopup('Liked');
    console.log(partn)
    if (!curUser?._j?.profileID || !partn) {
      console.error("Missing required IDs:", {
        profileId: curUser?._j?.profileID,
        targetUserId: partner?._id,
      });
      return;
    }
    const payload = {
      profileID: curUser?._j?.profileID, // Pass the logged-in user's ID here
      targetUserId: partn, // The ID of the profile being liked
      action: "like"
    };
    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result && result.statusCode === 200) {
        console.log('Profile liked successfully:', result);
      } else {
        console.error('Unexpected status code or response:', result);
      }
    } catch (error) {
      console.error('Error liking profile:', error);
    } finally {
      resetPosition();
    }
  };

  // Function to handle disliking a profile
  const dislikeProfile = async () => {
    showPopup('Disliked');
    const payload = {
      profileId: curUser?._j?.profileID, // Pass the logged-in user's ID here
      targetUserId: partn, // The ID of the profile being disliked
      action: "dislike"
    };

    try {
      const result = await callApi('/swipe/like_dislike', payload, 'POST');
      if (result.ok) {
        console.log('Profile disliked successfully:', result);
      }
    } catch (error) {
      console.error('Error disliking profile:', error);
    } finally {
      resetPosition();
    }
  };

  return (
    <View>
      {popupText ? (
        <View style={styles.popupContainer}>
          <Text style={styles.popupText}>{popupText}</Text>
        </View>
      ) : null}
      {partner && (
        <Animated.View
          {...panResponder.panHandlers}
          style={[position.getLayout(), styles.cardContainer]}
        >
          <View onPress={() => setCurImg((prev) => (prev + 1) % partner.userPhotos.length)} className="flex-1 mx-auto overflow-hidden rounded-[20px] w-[95%] h-[80vh] border relative">
            <ImageBackground className="w-full h-full" source={partner.userPhotos[curImg] || defaultProfile} resizeMode="cover">
              <View className="flex-1 flex-col justify-between">
                <View className="p-4 flex flex-row justify-around">
                  {partner.userPhotos.map((img: any, index: any) => (
                    <View
                      key={index}
                      className={`h-[10px] rounded-full transition-all ${curImg === index ? 'bg-blueText' : 'bg-[#ffffff75]'}`}
                      style={{ width: `${100 / Math.min(partner.userPhotos.length, 6) - 2}%` }}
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
                  <TouchableOpacity className="flex flex-row items-center gap-2 px-3" onPress={() => navigation.navigate('OtherProfile', { profileId: partner?.profileID })}>
                    <Image className="w-[60px] h-[60px] rounded-full" source={partner?.profilePic} />
                    <View className="flex flex-row gap-[1rem]">
                      <View>
                        <Text className="font-bold text-[20px] text-white">{partner?.userName}</Text>
                        <Text className="text-[12px] text-white">{partner?.location}</Text>
                      </View>
                      <Text className="font-bold text-[20px] text-white mx-2">|</Text>
                      <Text className="font-bold text-[20px] text-white">{getAge(partner?.dob)}</Text>
                    </View>
                  </TouchableOpacity>
                  <View className="px-5 flex flex-col gap-2 mt-2">
                    <Text className="text-[14px] text-inputBg2">{partner?.bio}</Text>
                  </View>
                </LinearGradient>
              </View>
            </ImageBackground>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: '95%',
    height: '45vh',
    borderRadius: 20,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  popupContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    zIndex: 1000,
    alignItems: 'center',
  },
  popupText: {
    backgroundColor: '#000',
    color: '#fff',
    padding: 10,
    borderRadius: 5,
  },
});
