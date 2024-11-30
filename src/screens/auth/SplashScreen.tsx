import React, { useEffect, useRef } from 'react';
import { View, Animated, Text, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import splash1 from '../../../assets/splash1.png';
import splash2 from '../../../assets/splash2.png';
import splash3 from '../../../assets/splash3.png';
import splash4 from '../../../assets/splash4.png';
import { getCurUser } from '../../util/getUser';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = ({ navigation }: any) => {
  const animatedValues = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0)
  ]).current;

  console.log("helo bhai")

  useEffect(() => {
    const animations = animatedValues.map((animatedValue: any, index: any) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(animatedValue, {
            toValue: index % 2 === 0 ? -40 : 40,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      )
    );

    Animated.stagger(300, animations).start();
  }, []);

  useEffect(() => {
    const checkUserStatus = async () => {
      // const user = await getCurUser();
      const user = await AsyncStorage.getItem('userData');
      console.log(user, "splash user")
      const timeout = setTimeout(() => {
        if (user && user !== 'nan') {
          navigation.replace('MainStack');
        } else {
          navigation.replace('AuthStack');
        }
      }, 1500);
      return () => clearTimeout(timeout);
    };

    checkUserStatus();
  }, [navigation]);

  return (
    <ScrollView className="flex-1">
      <View className="flex ml-5 mr-5 justify-around flex-row">
        {[splash4, splash3, splash2, splash1].map((imageSource, index) => (
          <Animated.Image
            key={index}
            source={imageSource}
            className="m-3 mt-0"
            style={{ transform: [{ translateY: animatedValues[index] }] }}
          />
        ))}
      </View>
      <View className="m-8 mt-20">
        <Text className="text-defaultText text-4xl font-bold">Embrace</Text>
        <Text className="text-defaultText text-4xl font-bold">fresh romance</Text>
        <Text className="text-defaultText text-4xl font-bold">bloom.</Text>
        <Text className="text-[#05050599] w-[90%]">
          Weaving timeless romance into every meeting, embracing love's journey
          with a modern flair.
        </Text>
      </View>
    </ScrollView>
  );
};

export default SplashScreen;


// import React, { useEffect, useRef } from 'react';
// import { View, Animated, Text, ScrollView, Image } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import splash1 from '../../../assets/splash1.png';
// import splash2 from '../../../assets/splash2.png';
// import splash3 from '../../../assets/splash3.png';
// import splash4 from '../../../assets/splash4.png';
// import callApi from '../../util/api';

// const SplashScreen = ({ navigation }: any) => {
//   const animatedValues = useRef([
//     new Animated.Value(0),
//     new Animated.Value(0),
//     new Animated.Value(0),
//     new Animated.Value(0),
//   ]).current;

//   useEffect(() => {
//     const animations = animatedValues.map((animatedValue: any, index: any) =>
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(animatedValue, {
//             toValue: index % 2 === 0 ? -40 : 40,
//             duration: 1500,
//             useNativeDriver: true,
//           }),
//           Animated.timing(animatedValue, {
//             toValue: 0,
//             duration: 1500,
//             useNativeDriver: true,
//           }),
//         ])
//       )
//     );

//     Animated.stagger(300, animations).start();
//   }, []);

//   useEffect(() => {
//     const checkUserStatus = async () => {
//       const user = await AsyncStorage.getItem('userData');
//       const parsedUser = user ? JSON.parse(user) : null;

//       if (parsedUser) {
//         // User exists, fetch profile data
//         try {
//           const profileResponse = await callApi(
//             '/profile/fetch/id',
//             { profileID: parsedUser.profileID },
//             'POST'
//           );

//           if (profileResponse.statusCode === 200) {
//             const profile = profileResponse.data;

//             // Check if profile is incomplete
//             if (
//               !profile.dob ||
//               !profile.height ||
//               !profile.location ||
//               !profile.gender ||
//               !profile.lookingFor ||
//               profile.dob === "" ||
//               profile.bio === "" ||
//               profile.height === "" ||
//               profile.location === "" ||
//               profile.gender === "" ||
//               profile.lookingFor === ""
//             ) {
//               navigation.replace('AuthStack'); // Navigate to SetupInit
//             } else {
//               navigation.replace('MainStack');
//             }
//           } else {
//             throw new Error('Failed to fetch profile details.');
//           }
//         } catch (error) {
//           console.error(error);
//           navigation.replace('AuthStack'); // Handle error by redirecting to AuthStack
//         }
//       } else {
//         // No user data found
//         navigation.replace('AuthStack');
//       }
//     };

//     checkUserStatus();
//   }, [navigation]);

//   return (
//     <ScrollView className="flex-1">
//       <View className="flex ml-5 mr-5 justify-around flex-row">
//         {[splash4, splash3, splash2, splash1].map((imageSource, index) => (
//           <Animated.Image
//             key={index}
//             source={imageSource}
//             className="m-3 mt-0"
//             style={{ transform: [{ translateY: animatedValues[index] }] }}
//           />
//         ))}
//       </View>
//       <View className="m-8 mt-20">
//         <Text className="text-defaultText text-4xl font-bold">Embrace</Text>
//         <Text className="text-defaultText text-4xl font-bold">fresh romance</Text>
//         <Text className="text-defaultText text-4xl font-bold">bloom.</Text>
//         <Text className="text-[#05050599] w-[90%]">
//           Weaving timeless romance into every meeting, embracing love's journey
//           with a modern flair.
//         </Text>
//       </View>
//     </ScrollView>
//   );
// };

// export default SplashScreen;
