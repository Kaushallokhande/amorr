import React, {useState} from 'react';
import {View,Image, Text} from 'react-native';
import CompatibilityScore from './CompatibilityScore';
import PremiumBtn from '../../../assets/PremiumIcon.png'
import InterestCapsule from '../InterestSection/InterestCapsule';

export default function ProfileDescription({
  Description,
  ProfileName,
  ProfileLocation,
  Bluetick,
  Personalinfo,
  LookingFor,
  PartnerProfile
}: any) {
  const [selectedInterest, setSelectedInterest] = useState([]);
  const a = ['deepak', 'atul', 'aryan', 'ayan', 'Kaluu', 'paisa'];
  const a1=["📏156 cm","🍷No","🚬No","♀️Women","👶Not Sure","👨‍👩‍👧‍👦Don’t have kids","🕉️Hindu"]
  return (
    <View>
      <View className=" flex flex-row justify-center">
        <Text className="text-defaultText text-2xl font-bold text-center">
          Deepak kumar shah | 21 
        </Text>
        <Image className='ml-2 w-8 h-8' source={PremiumBtn}/>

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
        {a1 && a1.length > 0 && (
          <View className="flex m-2 flex-row flex-wrap p-1">
            {a1.map((info: Any, index: Any) => (
              <Text
                key={index}
                className="text-defaultText bg-[#F3F3F3] p-2 m-1 rounded-2xl ">
                {info}
              </Text>
            ))}
          </View>
        )}
        {/* <View className="m-3">
          <InterestCapsule
            interest={a}
            selectedInterest={selectedInterest}
            setSelectedInterest={setSelectedInterest}
          />
        </View> */}

      </View>
      {PartnerProfile && (
        <View className="">
          <CompatibilityScore name={'ananya'} score={50} />
        </View>
      )}
      <View>
        <Text className="text-defaultText p-2 ml-2 text-2xl">
          I'm Looking For
        </Text>
        {a && a.length > 0 && (
          <View className="flex m-3 bg-[#F3F3F3]  border border-[#CACACA] rounded-lg flex-row flex-wrap p-2">
            {a.map((info: Any, index: Any) => (
              <Text
                key={index}
                className="text-defaultText  bg-white p-2 m-1 rounded-2xl  ">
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
                className="text-defaultText  bg-[#F3F3F3]  p-2 m-1 rounded-2xl  ">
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
