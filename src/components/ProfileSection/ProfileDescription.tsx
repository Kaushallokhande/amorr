import React,{useState} from 'react';
import {View, Text} from 'react-native';
import CompatibilityScore from './CompatibilityScore';
import InterestCapsule from '../InterestSection/InterestCapsule';
export default function ProfileDescription({
  Description,
  ProfileName,
  ProfileLocation,
  Bluetick,
  Personalinfo,
  LookingFor,
}: any) {
  const [selectedInterest, setSelectedInterest] = useState([]);
  const a = ['deepak', 'atul', 'aryan', 'ayan', 'Kaluu', 'paisa'];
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
        <Text className="text-defaultText">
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
        <View className='m-3'>
        <InterestCapsule interest={a} selectedInterest={selectedInterest} setSelectedInterest={setSelectedInterest} />
        </View>
      </View>
      <View className="">
        <CompatibilityScore name={'ananya'} score={50} />
      </View>
      <View>
        <Text className="text-defaultText p-2 ml-2 text-2xl">
          I'm Looking For
        </Text>
        {a && a.length > 0 && (
          <View className="flex m-3 bg-[#F5E0F7] rounded-lg flex-row flex-wrap p-2">
            {a.map((info: Any, index: Any) => (
              <Text
                key={index}
                className="text-defaultText  bg-white border-violet-600 p-2 m-1 rounded-2xl border ">
                {info}
              </Text>
            ))}
          </View>
        )}
      </View>
      <View>
        <Text className="text-defaultText ml-2 p-2 text-2xl">My Interest</Text>
        {a && a.length > 0 && (
          <View className="flex ml-3 mb-10 rounded-lg flex-row flex-wrap">
            {a.map((info: Any, index: Any) => (
              <Text
                key={index}
                className="text-defaultText  bg-white border-violet-600 p-2 m-1 rounded-2xl border ">
                {info}
              </Text>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

// COMMENTS BY AYUSH
// Use InterstCapusule everywhere you depict the interests