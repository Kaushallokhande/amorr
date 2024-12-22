// import React, { useEffect, useRef } from 'react';
// import { View, Animated, Text, ScrollView, Image } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import splash1 from '../../../assets/splash1.png';
// import splash2 from '../../../assets/splash2.png';
// import splash3 from '../../../assets/splash3.png';
// import splash4 from '../../../assets/splash4.png';
// import { getCurUser } from '../../util/getUser';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const SplashScreen = ({ navigation }: any) => {
//   const animatedValues = useRef([
//     new Animated.Value(0),
//     new Animated.Value(0),
//     new Animated.Value(0),
//     new Animated.Value(0)
//   ]).current;

//   console.log("helo bhai")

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
//       // const user = await getCurUser();
//       const user = await AsyncStorage.getItem('userData');
//       console.log(user, 'splash user');
//       const timeout = setTimeout(() => {
//         if (user && user !== 'nan') {
//           navigation.replace('MainStack');
//         } else {
//           navigation.replace('AuthStack');
//         }
//       }, 1500);
//       return () => clearTimeout(timeout);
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




// import React, { useEffect, useRef } from 'react';
// import { View, Animated, Text, ScrollView, Alert } from 'react-native';
// import Geolocation from 'react-native-geolocation-service';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// import splash1 from '../../../assets/splash1.png';
// import splash2 from '../../../assets/splash2.png';
// import splash3 from '../../../assets/splash3.png';
// import splash4 from '../../../assets/splash4.png';

// const SplashScreen = ({ navigation }: any) => {
//   const animatedValues = useRef([
//     new Animated.Value(0),
//     new Animated.Value(0),
//     new Animated.Value(0),
//     new Animated.Value(0),
//   ]).current;

//   useEffect(() => {
//     const animations = animatedValues.map((animatedValue, index) =>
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
//       if (!user || user === 'nan') {
//         navigation.replace('AuthStack');
//         return;
//       }

//       Geolocation.getCurrentPosition(
//         async (position) => {
//           console.log('Current position:', position);
//           const { latitude, longitude } = position.coords;
//           const { data } = await axios.post('/update/location', {
//             userID: JSON.parse(user).id,
//             latitude,
//             longitude,
//           });
//           console.log('Location update response:', data);

//           if (data.hasMovedExtensively) {
//             Alert.alert(
//               'Location Update',
//               'You may see different matches due to changes in your region.',
//               [{ text: 'OK', onPress: () => navigation.replace('MainStack') }]
//             );
//           } else {
//             console.log('Navigation to main stack');
//             navigation.replace('MainStack');
//           }
//         },
//         (error) => {
//           console.error('Error getting current position:', error);
//           console.log('Navigation to main stack');
//           navigation.replace('MainStack');
//         },
//         { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
//       );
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




import React, { useEffect, useRef } from 'react';
import { View, Animated, Text, ScrollView, Alert } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import AsyncStorage from '@react-native-async-storage/async-storage';
import splash1 from '../../../assets/splash1.png';
import splash2 from '../../../assets/splash2.png';
import splash3 from '../../../assets/splash3.png';
import splash4 from '../../../assets/splash4.png';
import callApi from '../../util/api'; // Adjust the path based on your project structure
import { getCurUser } from '../../util/getUser';

const SplashScreen = ({ navigation }: any) => {
  const animatedValues = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  useEffect(() => {
    const animations = animatedValues.map((animatedValue, index) =>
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
      try {
        // Resolve the promise returned by getCurUser
        const user = await getCurUser();
    
        if (!user || user === 'nan') {
          console.log('User not found or invalid, redirecting to AuthStack');
          navigation.replace('AuthStack');
          return;
        }
    
        const { _id } = user;
    
        Geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            console.log('Retrieved position:', { latitude, longitude });
    
            try {
              const response = await callApi(
                '/profile/update/location',
                { userID: _id, latitude, longitude },
                'POST'
              );
    
              console.log('Location update response:', response);
    
              if (response?.hasMovedExtensively) {
                Alert.alert(
                  'Location Update',
                  'You may see different matches due to changes in your region.',
                  [{ text: 'OK', onPress: () => navigation.replace('MainStack') }]
                );
              } else {
                console.log('Navigation to MainStack');
                navigation.replace('MainStack');
              }
            } catch (error) {
              console.error('Error updating location:', error);
              navigation.replace('MainStack');
            }
          },
          (error) => {
            console.error('Error getting current position:', error);
            navigation.replace('MainStack');
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      } catch (error) {
        console.error('Error resolving user data or making API call:', error);
        navigation.replace('AuthStack'); // Fallback to login if any unexpected issue occurs
      }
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
