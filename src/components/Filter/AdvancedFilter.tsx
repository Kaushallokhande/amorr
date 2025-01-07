import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import InterestCapsule from '../InterestSection/InterestCapsule';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import MaxDistance from './MaxDistance';
import HeightFilter from './HeightFilter';
import LifeStylePreferencesAdvance from './LifeStylePreferencesAdvance';
import HeartLongingCompFilterAdvance from './HeartLongingCompFilterAdvance';

export default function AdvancedFilter({ finalFilterdata, setFinalFilterData }: any) {
  const [expandedCategory, setExpandedCategory] = useState(null);

  // State to track selected interest in the required format
  const [selectedInterests, setSelectedInterests] = useState([]);

  const interestDemo = [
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
      code: 'drink',
      interestCategory: 'Do you drink alcohol?',
      interests: [
        '🍺 Yes, Regularly',
        '🍷 Occasionally',
        '🚫 No',
        '🤷 Prefer Not To Say',
      ],
    },
  ];

  const handleCategoryPress = (index: any) => {
    setExpandedCategory((prevIndex) => (prevIndex === index ? null : index));
  };

  const handleInterestSelection = (interest: any, code: any, title: any) => {
    setSelectedInterests((prevState: any) => {
      // Check if the category already has a selected answer
      const existingIndex = prevState.findIndex((item: any) => item.code === code);

      if (existingIndex !== -1) {
        // Update the existing selection
        const updatedState = [...prevState];
        updatedState[existingIndex] = { code, title, answer: interest };
        return updatedState;
      }

      // Add a new selection
      console.log(selectedInterests)
      return [...prevState, { code, title, answer: interest }];
    });
  };

  useEffect(() => {
    setFinalFilterData((prevState: any) => ({
      ...prevState,
      specInterests: selectedInterests
    }));
  }, [selectedInterests]);

  return (
    // <ScrollView className="flex-1 mb-44">
    //   <Text className="text-defaultText mb-2">
    //     What are your lifestyle preferences?
    //   </Text>
    //   <View className="bg-[#F5E0F7] rounded-lg p-3 rounded-xl">
    //     {interestDemo?.map((interestCategory, index) => (
    //       <TouchableOpacity
    //         key={index}
    //         onPress={() => handleCategoryPress(index)}
    //         className="bg-white m-1 w-[100%] p-2 rounded-2xl mx-auto"
    //       >
    //         <View className="py-2 text-defaultText flex flex-row w-full items-center justify-between">
    //           <Text className="p-2 text-defaultText">{interestCategory.interestCategory}</Text>
    //           <Icon
    //             name={`chevron-${expandedCategory === index ? 'down' : 'right'}`}
    //             color="black"
    //             size={25}
    //           />
    //         </View>
    //         {expandedCategory === index && (
    //           <View className="flex flex-row flex-wrap">
    //             {interestCategory.interests?.map((interestItem, interestIndex) => (
    //               <View key={interestIndex}>
    //                 {/* Pass a handler to allow only one selection per category */}
    //                 <InterestCapsule
    //                   index={interestIndex}
    //                   interest={interestItem}
    //                   setSelectedInterest={() =>
    //                     handleInterestSelection(
    //                       interestItem,
    //                       interestCategory.code,
    //                       interestCategory.interestCategory
    //                     )
    //                   }
    //                   selectedInterest={
    //                     selectedInterests.find(
    //                       (item) => item.code === interestCategory.code
    //                     )?.answer === interestItem
    //                       ? [interestItem]
    //                       : [] // Pass selected items for highlighting
    //                   }
    //                 />
    //               </View>
    //             ))}
    //           </View>
    //         )}
    //       </TouchableOpacity>
    //     ))}
    //   </View>

    //   <Text className="p-2 mt-4">
    //     <Text className="text-[#3B3535] font-bold font-[Aileron]">NOTE:</Text>{' '}
    //     <Text className="text-[#3B3535] opacity-40">
    //       The filters on this page are designed to refine your search for potential matches based on your preferences.
    //       Adjusting these settings will help personalize your experience and improve your profile visibility.
    //     </Text>
    //   </Text>
    // </ScrollView>
    <View className="flex-1 px-3 mb-20">
      <Text
        style={{ marginBottom: hp('1%'), fontSize: rf(1.8) }}
        className="text-defaultText font-bold">
        How tall do they stand in the eyes of love?
      </Text>
      <HeightFilter
        finalFilterdata={finalFilterdata}
        setFinalFilterData={setFinalFilterData}
      />
      <Text
        style={{ marginBottom: hp('1%'), marginTop: hp('3%'), fontSize: rf(1.8) }}
        className="text-defaultText font-bold">
        What are your lifestyle preferences?
      </Text>
      <LifeStylePreferencesAdvance />
      <Text
        style={{ marginBottom: hp('1%'), marginTop: hp('3%'), fontSize: rf(1.8) }}
        className="text-defaultText font-bold">
        What is their heart longing for?
      </Text>
      <HeartLongingCompFilterAdvance />
      
    </View>
  );
}
