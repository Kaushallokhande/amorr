import React, { useReducer, useState } from 'react';
import { View, Text, Image } from 'react-native';
import CompatibilityScore from './CompatibilityScore';
import InterestCapsule from '../InterestSection/InterestCapsuleDisplay';
import PremiumBtn from '../../../assets/PremiumIcon.png';
export default function ProfileDescription({
  Description,
  ProfileName,
  ProfileLocation,
  Bluetick,
  Personalinfo,
  PartnerProfile,
  user,
}: any) {
  const [selectedInterest, setSelectedInterest] = useState([]);
  const { LookingFor, MyInterest } = user;
  const a = [
    `📏 ${user.height} cm`,
    '🍷 No',
    '🚬 No',
    `${user.gender === 'f'
      ? '♀️ Women'
      : user.gender === 'm'
        ? '♂️ Man'
        : user.gender === 'o'
          ? 'Non-Binary'
          : null
    }`,
    '👶 Not Sure',
    '👨‍👩‍👧‍👦 Dont have kids',
    '🕉️ Hindu',
  ];
  return (
    <View>
      <View className=" flex flex-row justify-center">
        <Text className="text-defaultText text-2xl font-bold text-center">
          {user.name}
        </Text>
        <Image className="ml-2 w-8 h-8" source={PremiumBtn} />
      </View>

      <Text className="text-center pt-1 text-defaultText">
        {user.location}
      </Text>

      <View className="m-2 p-1">
        <Text className="text-defaultText text-center">
          {user?.bio || 'Bio not available'}
        </Text>
      </View>

      <View className=" m-1">
        {/* {a1 && a1.length > 0 && (
          <View className="flex m-2 flex-row flex-wrap p-1">
            {a1.map((info: Any, index: Any) => (
              <Text
                key={index}
                className="text-defaultText bg-[#F3F3F3] p-2 m-1 rounded-2xl ">
                {info}
              </Text>
            ))}
          </View>
        )} */}
        <View className="m-3 flex flex-row flex-wrap">
          {/* <InterestCapsule interest={a} selectedInterest={selectedInterest} setSelectedInterest={setSelectedInterest} /> */}
          {a.map((info: any, index: any) => (
            <InterestCapsule
              interest={info}
              selectedInterest={selectedInterest}
              setSelectedInterest={setSelectedInterest}
            />
          ))}
        </View>
      </View>
      {PartnerProfile && (
        <View className="">
          <CompatibilityScore name={'Ananya'} score={50} />
        </View>
      )}
      <View>
        <Text className="text-defaultText p-2 ml-2 text-2xl">
          I'm Looking For
        </Text>
        {LookingFor && LookingFor.length > 0 && (
          <View className="flex m-3 bg-[#f3f3f3] border border-[#cacaca] rounded-lg flex-row flex-wrap p-2">
            {LookingFor.map((info: any, index: any) => (
              <View
                key={index}
                className={`bg-[#fff] m-1 p-3 py-1 rounded-full flex flex-row justify-between items-center`}>
                <Text className={`text-black`}>{info}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
      <View>
        <Text className="text-defaultText ml-2 p-2 text-2xl">My Interest</Text>
        {MyInterest && MyInterest.length > 0 && (
          <View className="flex ml-3 mb-10 rounded-lg flex-row flex-wrap">
            {MyInterest.map((info: any, index: any) => (
              <InterestCapsule
                index={index}
                interest={info}
                selectedInterest={selectedInterest}
                setSelectedInterest={setSelectedInterest}
              />
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

// COMMENTS BY AYUSH
// Use InterstCapusule everywhere you depict the interests
