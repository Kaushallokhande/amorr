import React, { useReducer, useState } from 'react';
import { View, Text, Image } from 'react-native';
import CompatibilityScore from './CompatibilityScore';
import InterestCapsule from '../InterestSection/InterestCapsuleDisplay';
import PremiumBtn from '../../../assets/PremiumIcon.png';
import StarTick from '../../AssetsComponents/General/StarTick.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function ProfileDescription({
  Description,
  ProfileName,
  ProfileLocation,
  Bluetick,
  Personalinfo,
  PartnerProfile,
  user,
  userr,
}: any) {
  const [selectedInterest, setSelectedInterest] = useState([]);
  const LookingFor = ["A Long Term Relationship","A Life Partner","Ambition","Confidence","Loyalty",];
  const MyInterest = ["A Long Term Relationship","A Life Partner","Ambition","Confidence","Loyalty",];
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
      <View className=" flex flex-row justify-center items-center">
        <Text style={{ fontSize: rf(3) }} className="text-defaultText font-bold">
          {userr?.username || user?.userName || user?.username || "Ayush Awasthi"}
        </Text>
        <Text style={{ fontSize: rf(3) }} className="text-defaultText font-bold mx-2">|</Text>
        <Text style={{ fontSize: rf(3) }} className="text-defaultText font-bold mr-3">
          {user.age || 20}
        </Text>
        <StarTick height={hp('3%')} width={hp('3%')} />
      </View>

      <Text style={{ fontSize: rf(1.6) }} className="text-center pt-1 text-defaultText">
        {user?.city || "Lucknow"}
      </Text>

      <View className="m-2 p-1">
        <Text style={{ fontSize: rf(1.7) }} className="text-defaultText text-center text-justify">
          {'Hey, I\'m Ayush, just another soul wandering through the labyrinth of dating apps, searching for that perfect spark. I believe in heartfelt connections and enjoying the simple joys of life.' || user?.bio || 'Bio not available'}
        </Text>
      </View>
      <View className=" m-1">
       
        <View className="m-3 flex flex-row flex-wrap">
        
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
      {LookingFor && LookingFor.length > 0 && (
      <View>
        <Text
            style={{ fontSize: rf(2.5) }}
            className="text-defaultText p-2 ml-2">
          I'm Looking For
        </Text>

          <View className="flex m-3 bg-[#f3f3f3] border border-[#cacaca] rounded-lg flex-row flex-wrap p-2">
            {LookingFor.map((info: any, index: any) => (
              <View
                key={index}
                className={`bg-[#fff] m-1 p-3 py-1 rounded-full flex flex-row justify-between items-center`}>
                <Text
                    style={{ fontSize: rf(1.6) }}
                    className={`text-black`}>{info}</Text>
              </View>
            ))}
          </View>
      </View>)}
      <View>
        <Text
            style={{ fontSize: rf(2.5) }}
            className="text-defaultText ml-2 p-2">My Interest</Text>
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
      <View></View>
    </View>
  );
}
