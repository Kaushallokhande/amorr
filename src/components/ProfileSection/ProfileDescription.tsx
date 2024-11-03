import React, { useState } from 'react';
import { View, Text } from 'react-native';
import CompatibilityScore from './CompatibilityScore';
import InterestCapsule from '../InterestSection/InterestCapsuleDisplay';
export default function ProfileDescription({
  Description,
  ProfileName,
  ProfileLocation,
  Bluetick,
  Personalinfo,
  LookingFor,
}: any) {
  const [selectedInterest, setSelectedInterest] = useState([]);
  const a = ['📏 157 cm', '🍷 No', '🚬 No', '♀️ Women', '👶 Not Sure', '👨‍👩‍👧‍👦 Dont have kids', '🕉️ Hindu'];
  return (
    <View>
      <View className="">
        <Text className="text-defaultText text-2xl font-bold text-center">
          Deepak kumar shah | 21 🌟{' '}
        </Text>
      </View>

      <Text className="text-center pt-1 text-defaultText">
        Location, Uttar Pradesh
      </Text>

      <View className="m-2 p-1">
        <Text className="text-defaultText text-center">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia ad
          explicabo laborum, dolorem incidunt nesciunt at ea sint illo ut?
          Recusandae est eveniet et, quam nesciunt iure hic officia quaerat!
        </Text>
      </View>

      <View className=" m-1">
        {/* {a && a.length > 0 && (
          <View className="flex m-2 flex-row flex-wrap p-1">
            {a.map((info: Any, index: Any) => (
              <Text
                key={index}
                className="text-defaultText border-violet-600 p-2 m-1 rounded-2xl border ">
                {info}
              </Text>
            ))}
          </View>
        )} */}
        <View className='m-3 flex flex-row flex-wrap'>
          {/* <InterestCapsule interest={a} selectedInterest={selectedInterest} setSelectedInterest={setSelectedInterest} /> */}
          {a.map((info: any, index: any) => <InterestCapsule interest={info} selectedInterest={selectedInterest} setSelectedInterest={setSelectedInterest} />)}
        </View>
      </View>
      <View className="">
        <CompatibilityScore name={'Ananya'} score={50} />
      </View>
      <View>
        <Text className="text-defaultText p-2 ml-2 text-2xl">
          I'm Looking For
        </Text>
        {a && a.length > 0 && (
          <View className="flex m-3 bg-[#f3f3f3] border border-[#cacaca] rounded-lg flex-row flex-wrap p-2">
            {a.map((info: Any, index: Any) => (
              <View
                key={index}
                className={`bg-[#fff] m-1 p-3 py-1 rounded-full flex flex-row justify-between items-center`}
              >
                <Text className={`text-black`}>
                  {info}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
      <View>
        <Text className="text-defaultText ml-2 p-2 text-2xl">My Interest</Text>
        {a && a.length > 0 && (
          <View className="flex ml-3 mb-10 rounded-lg flex-row flex-wrap">
            {a.map((info: any, index: any) => (
              <InterestCapsule interest={info} selectedInterest={selectedInterest} setSelectedInterest={setSelectedInterest} />
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

// COMMENTS BY AYUSH
// Use InterstCapusule everywhere you depict the interests