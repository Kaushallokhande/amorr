// import {View, Text} from 'react-native';
// import React from 'react';
// import InterestSection from '../../../components/InterestSection/InterestSection';
// import {ScrollView} from 'react-native-gesture-handler';
// import AuthButton from '../../../components/AuthButton';

// export default function KnowYouBetter({navigation}: any) {
//   const interestDemo = [
//     {
//       interestCategory: 'Do you own a pet?',
//       interests: [
//         '😺 Yes, Cat',
//         '🐶 Yes, Dog',
//         '🐰 Yes, Other',
//         '🦖 Yes, Exotic Pets',
//         '🐾 Yes, Both',
//         '🚫 No',
//       ],
//     },
//     {
//       interestCategory: 'Could you please specify your religion?',
//       interests: [
//         '✝️ Christianity',
//         '🕉️ Hinduism',
//         '🕌 Islam',
//         '🌟 Prefer Not To Say',
//         '🚫 Atheist',
//         '🌏 Other',
//       ],
//     },
//     {
//       interestCategory: 'Do you own a pet?',
//       interests: [
//         '😺 Yes, Cat',
//         '🐶 Yes, Dog',
//         '🐰 Yes, Other',
//         '🦖 Yes, Exotic Pets',
//         '🐾 Yes, Both',
//         '🚫 No',
//       ],
//     },
//     {
//       interestCategory: 'Could you please specify your religion?',
//       interests: [
//         '✝️ Christianity',
//         '🕉️ Hinduism',
//         '🕌 Islam',
//         '🌟 Prefer Not To Say',
//         '🚫 Atheist',
//         '🌏 Other',
//       ],
//     },
//   ];

//   return (
//     <View className="h-full flex-1 py-[50px]">
//       <View className="mt-[50px]">
//         <Text
//           style={{fontFamily: 'Satoshi'}}
//           className="text-[40px] font-bold text-center text-gray-800">
//           Know You Better
//         </Text>
//         <Text className="text-center text-defaultText mx-auto p-2 w-[70%]">
//           Please select two or more to proceed.
//         </Text>
//       </View>
//       <ScrollView>
//         {interestDemo?.map((interest: any, index: any) => (
//           <InterestSection
//             key={index}
//             interestCategory={interest.interestCategory}
//             interests={interest.interests}
//           />
//         ))}
//       </ScrollView>
//       {/* <View> */}
//       <View className="w-[90%] mx-auto p-4">
//         <AuthButton
//           btnLabel="Next"
//           navTo="YourBestShots"
//           navigation={navigation}
//         />
//       </View>
//       {/* </View> */}
//     </View>
//   );
// }

// import React, { useState } from 'react';
// import { View, Text, ScrollView, Alert } from 'react-native';
// import InterestSection from '../../../components/InterestSection/InterestSection';
// import AuthButton from '../../../components/AuthButton';
// import callApi from '../../../util/api';

// export default function KnowYouBetter({ navigation }: any) {
//   const [selectedInterests, setSelectedInterests] = useState([]);

//   const interestDemo = [
//     {
//       code: 'own_pet',
//       interestCategory: 'Do you own a pet?',
//       interests: [
//         '😺 Yes, Cat',
//         '🐶 Yes, Dog',
//         '🐰 Yes, Other',
//         '🦖 Yes, Exotic Pets',
//         '🐾 Yes, Both',
//         '🚫 No',
//       ],
//     },
//     {
//       code: 'religion',
//       interestCategory: 'Could you please specify your religion?',
//       interests: [
//         '✝️ Christianity',
//         '🕉️ Hinduism',
//         '🕌 Islam',
//         '🌟 Prefer Not To Say',
//         '🚫 Atheist',
//         '🌏 Other',
//       ],
//     },
//   ];

//   const handleInterestSelection = (code: any, category: any, interest: any) => {
//     setSelectedInterests((prev: any) => {
//       const existingCategory = prev.find((item: any) => item.code === code);

//       if (existingCategory) {
//         const updated = prev.map((item: any) =>
//           item.code === code
//             ? { ...item, interest }
//             : item
//         );
//         return updated;
//       }

//       return [...prev, { code, category, interest }];
//     });
//   };

//   const handleSubmit = async () => {
//     if (selectedInterests.length < 2) {
//       Alert.alert('Error', 'Please select at least two interests.');
//       return;
//     }

//     const payload = {
//       specInterests: selectedInterests.map((item: any) => ({
//         code: item.code,
//         title: item.category,
//         answer: item.interest,
//       })),
//     };

//     try {
//       const response = await callApi('/profile/update', payload, 'PUT');
//       if (response.status === 200) {
//         Alert.alert('Success', 'Profile updated successfully.');
//         navigation.navigate('YourBestShots');
//       } else {
//         Alert.alert('Error', response.message || 'Failed to update profile.');
//       }
//     } catch (error) {
//       console.error('Error updating profile:', error);
//       Alert.alert('Error', 'An unexpected error occurred.');
//     }
//   };

//   return (
//     <View className="h-full flex-1 py-[50px]">
//       <View className="mt-[50px]">
//         <Text
//           style={{ fontFamily: 'Satoshi' }}
//           className="text-[40px] font-bold text-center text-gray-800">
//           Know You Better
//         </Text>
//         <Text className="text-center text-defaultText mx-auto p-2 w-[70%]">
//           Please select two or more to proceed.
//         </Text>
//       </View>
//       <ScrollView>
//         {interestDemo.map((interest, index) => (
//           <InterestSection
//             key={index}
//             interestCategory={interest.interestCategory}
//             interests={interest.interests}
//             onSelect={(selected) =>
//               handleInterestSelection(interest.code, interest.interestCategory, selected)
//             }
//           />

//         ))}
//       </ScrollView>
//       <View className="w-[90%] mx-auto p-4">
//         <AuthButton btnLabel="Next" onPress={handleSubmit} />
//       </View>
//     </View>
//   );
// }

// import React, { useState } from 'react';
// import { View, Text, ScrollView, Alert } from 'react-native';
// import InterestSection from '../../../components/InterestSection/InterestSection';
// import AuthButton from '../../../components/AuthButton';
// import callApi from '../../../util/api';

// export default function KnowYouBetter({ navigation }: any) {
//   const [selectedInterests, setSelectedInterests] = useState([]);

//   const interestDemo = [
//     {
//       code: 'own_pet',
//       interestCategory: 'Do you own a pet?',
//       interests: [
//         '😺 Yes, Cat',
//         '🐶 Yes, Dog',
//         '🐰 Yes, Other',
//         '🦖 Yes, Exotic Pets',
//         '🐾 Yes, Both',
//         '🚫 No',
//       ],
//     },
//     {
//       code: 'religion',
//       interestCategory: 'Could you please specify your religion?',
//       interests: [
//         '✝️ Christianity',
//         '🕉️ Hinduism',
//         '🕌 Islam',
//         '🌟 Prefer Not To Say',
//         '🚫 Atheist',
//         '🌏 Other',
//       ],
//     },
//   ];

//   const handleInterestSelection = (code: any, category: any, selected: any) => {
//     setSelectedInterests((prev: any) => {
//       const existingCategory = prev.find((item: any) => item.code === code);

//       if (existingCategory) {
//         return prev.map((item: any) =>
//           item.code === code ? { ...item, interest: selected } : item
//         );
//       }
//       return [...prev, { code, category, interest: selected }];
//     });
//   };

//   const handleSubmit = async () => {
//     if (selectedInterests.length < interestDemo.length) {
//       Alert.alert('Error', 'Please select at least one option from each category.');
//       return;
//     }

//     const payload = {
//       specInterests: selectedInterests.map((item: any) => ({
//         code: item.code,
//         title: item.category,
//         answer: item.interest,
//       })),
//     };

//     try {
//       const response = await callApi('/profile/update', payload, 'PUT');
//       if (response.status === 200) {
//         Alert.alert('Success', 'Profile updated successfully.');
//         navigation.navigate('YourBestShots');
//       } else {
//         Alert.alert('Error', response.message || 'Failed to update profile.');
//       }
//     } catch (error) {
//       console.error('Error updating profile:', error);
//       Alert.alert('Error', 'An unexpected error occurred.');
//     }
//   };

//   return (
//     <View className="h-full flex-1 py-[50px]">
//       {/* Header */}
//       <View className="mt-[50px]">
//         <Text
//           style={{ fontFamily: 'Satoshi' }}
//           className="text-[40px] font-bold text-center text-gray-800">
//           Know You Better
//         </Text>
//         <Text className="text-center text-defaultText mx-auto p-2 w-[70%]">
//           Please select one or more options in each category.
//         </Text>
//       </View>

//       {/* Interest Sections */}
//       <ScrollView>
//         {interestDemo.map((interest, index) => (
//           <InterestSection
//             key={index}
//             interestCategory={interest.interestCategory}
//             interests={interest.interests}
//             selectedInterest={
//               selectedInterests.find((item: any) => item.code === interest.code)
//                 ?.interest || []
//             }
//             onSelect={(selected) =>
//               handleInterestSelection(interest.code, interest.interestCategory, selected)
//             }
//           />
//         ))}
//       </ScrollView>

//       {/* Submit Button */}
//       <View className="w-[90%] mx-auto p-4">
//         <AuthButton btnLabel="Next" onPress={handleSubmit} />
//       </View>
//     </View>
//   );
// }

import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, Alert, BackHandler} from 'react-native';
import InterestSection from '../../../components/InterestSection/InterestSection';
import AuthButton from '../../../components/AuthButton';
import callApi from '../../../util/api';
import {getCurUser} from '../../../util/getUser';

export default function KnowYouBetter({navigation}: any) {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [curUser, setCurUser] = useState<any>();

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurUser();
      console.log('user:', user);
      setCurUser(user);
    };
    fetchUser();

    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [navigation]);

  const interestDemo = [
    {
      code: 'own_pet',
      interestCategory: 'Do you own a pet?',
      interests: [
        '😺 Yes, Cat',
        '🐶 Yes, Dog',
        '🐰 Yes, Other',
        '🦖 Yes, Exotic Pets',
        '🐾 Yes, Both',
        '🚫 No Pets',
      ],
    },
    {
      code: 'religion',
      interestCategory: 'Could you please specify your religion?',
      interests: [
        '✝️ Christianity',
        '🕉️ Hinduism',
        '🕌 Islam',
        '🌟 Prefer Not To Say',
        '🚫 Atheist',
        '🌏 Other',
      ],
    },
    {
      code: 'kids',
      interestCategory: 'Do you have or want kids?',
      interests: [
        '👶 I Have Kids',
        '👶 I Want Kids Someday',
        '🚫 I Don’t Want Kids',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'fitness',
      interestCategory: 'How important is fitness to you?',
      interests: [
        '💪 Fitness Enthusiast',
        '🏃‍♂️ Regularly Active',
        '🛋️ Lightly Active',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'diet',
      interestCategory: 'What describes your diet best?',
      interests: [
        '🥩 Non-Vegetarian',
        '🥗 Vegetarian',
        '🌱 Vegan',
        '🐟 Pescatarian',
        '🥚 Eggetarian',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'smoking',
      interestCategory: 'Do you smoke?',
      interests: [
        '🚬 Yes, Regularly',
        '💨 Occasionally',
        '🚫 No',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'drink',
      interestCategory: 'Do you drink alcohol?',
      interests: [
        '🍺 Yes, Regularly',
        '🍷 Occasionally',
        '🚫 No',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'travel_frequency',
      interestCategory: 'How often do you travel?',
      interests: [
        '✈️ Frequently',
        '🚗 Occasionally',
        '🏡 Rarely',
        '🚫 Never',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'political_views',
      interestCategory: 'How would you describe your political views?',
      interests: [
        '🗳️ Liberal',
        '🤝 Moderate',
        '🏛️ Conservative',
        '🚫 Apolitical',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'music_taste',
      interestCategory: 'What’s your favorite music genre?',
      interests: [
        '🎸 Rock',
        '🎤 Pop',
        '🎹 Classical',
        '🎵 Hip-Hop',
        '🎼 Jazz',
        '🎻 Country',
        '🎧 EDM',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'movie_genre',
      interestCategory: 'What’s your favorite movie genre?',
      interests: [
        '🎥 Action',
        '🤣 Comedy',
        '💘 Romance',
        '👻 Horror',
        '🧠 Thriller',
        '🎞️ Drama',
        '🛸 Sci-Fi',
        '🤷 Prefer Not To Say',
      ],
    },
    {
      code: 'cuisine',
      interestCategory: 'What type of cuisine do you enjoy the most?',
      interests: [
        '🍕 Italian',
        '🍣 Japanese',
        '🌮 Mexican',
        '🥘 Indian',
        '🍔 American',
        '🍜 Chinese',
        '🥗 Mediterranean',
        '🌍 African',
        '🍷 French',
        '🍤 Thai',
        '🥩 BBQ/Grill',
        '🧀 European',
        '🤷 Prefer Not To Say',
      ],
    },
  ];

  const handleInterestSelection = (code: any, category: any, selected: any) => {
    setSelectedInterests((prev: any) => {
      const updated = prev.filter((item: any) => item.code !== code);
      return [...updated, {code, category, interest: selected}];
    });
  };

  const handleSubmit = async () => {
    if (selectedInterests.length < interestDemo.length) {
      Alert.alert('Error', 'Please select one option from each category.');
      return;
    }

    const payload = {
      userID: curUser?._id,
      specInterests: selectedInterests.map((item: any) => ({
        code: item.code,
        title: item.category,
        answer: item.interest,
      })),
    };

    try {
      const response = await callApi('/profile/update', payload, 'POST');
      if (response.statusCode === 200) {
        Alert.alert('Success', 'Profile updated successfully.');
        navigation.navigate('YourBestShots');
      } else {
        Alert.alert('Error', response.message || 'Failed to update profile.');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'An unexpected error occurred.');
    }
  };

  return (
    <View className="h-full flex-1 py-[50px]">
      {/* Header */}
      <View className="mt-[50px]">
        <Text
          style={{fontFamily: 'Satoshi'}}
          className="text-[40px] font-bold text-center text-gray-800">
          Know You Better
        </Text>
        <Text className="text-center text-defaultText mx-auto p-2 w-[70%]">
          Please select one option in each category to proceed.
        </Text>
      </View>

      {/* Interest Sections */}
      <ScrollView>
        {interestDemo.map((interest, index) => (
          <InterestSection
            key={index}
            interestCategory={interest.interestCategory}
            interests={interest.interests}
            selectedInterest={
              selectedInterests.find((item: any) => item.code === interest.code)
                ?.interest || ''
            }
            onSelect={selected =>
              handleInterestSelection(
                interest.code,
                interest.interestCategory,
                selected,
              )
            }
          />
        ))}
      </ScrollView>

      {/* Submit Button */}
      <View className="w-[90%] mx-auto p-4">
        <AuthButton btnLabel="Next" navTo="" onPress={handleSubmit} />
      </View>
    </View>
  );
}
