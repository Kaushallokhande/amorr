import React, { useReducer, useState } from 'react';
import { View, Text, Image } from 'react-native';
import CompatibilityScore from './CompatibilityScore';
import InterestCapsule from '../InterestSection/InterestCapsuleDisplay';
import PremiumBtn from '../../../assets/PremiumIcon.png';
import StarTick from '../../AssetsComponents/General/StarTick.tsx';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import PhotoGallery from './PhotoGallery';

export default function ProfileDescription({
  curUserProfile,
  PartnerProfile,
  user,
  userr,
}: any) {
  const [selectedInterest, setSelectedInterest] = useState([]);
  const [curUser, setCurUser] = useState(userr);

  console.log(user, "FROM PROFILE DESCRIPTION");

  const getInterest = (code: any) => user?.specInterests?.find(
    (specInterest: any) =>
      specInterest.code === code
  );

  function getScoreByMatchId(matchId: any) {
    if (!Array.isArray(user?.preferredProfiles)) {
      console.log("user.preferredProfiles is not defined or not an array");
      // return null;
    }

    for (const profile of user.preferredProfiles) {
      if (profile.match === matchId) {
        return profile.score;
      }
    }
    return null;
  }


  const lookingFor = [
    getInterest('own_pet')?.answer,
    getInterest('travel_frequency')?.answer,
    getInterest('fitness')?.answer,
    getInterest('political_views')?.answer,
    getInterest('music_taste')?.answer,
    getInterest('movie_genre')?.answer
  ]

  const a = [
    `📏 ${user?.height} cm`,
    `🍷${getInterest('drink')?.answer}`,
    `🚬${getInterest('smoking')?.answer}`,
    `${user?.gender === 'f'
      ? '♀️ Women'
      : user?.gender === 'm'
        ? '♂️ Man'
        : user?.gender === 'o'
          ? 'Non-Binary'
          : null
    }`,
    `${getInterest('kids')?.answer}`,
    `${getInterest('diet')?.answer}`,
    `${getInterest('religion')?.answer}`,
  ];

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

  return (
    <View>
      <View className=" flex flex-row justify-center items-center">
        <Text style={{ fontSize: rf(3) }} className="text-defaultText font-bold">
          {user?.userName || user?.username}
        </Text>
        <Text style={{ fontSize: rf(3) }} className="text-defaultText font-bold mx-2">|</Text>
        <Text style={{ fontSize: rf(3) }} className="text-defaultText font-bold mr-3">
          {getAge(new Date(user?.dob)) || 20}
        </Text>
        <StarTick height={hp('3%')} width={hp('3%')} />
      </View>

      <Text style={{ fontSize: rf(1.6) }} className="text-center pt-1 text-defaultText">
        {user?.city || "Lucknow"}
      </Text>

      <View className="m-2 p-1">
        <Text style={{ fontSize: rf(1.7) }} className="text-defaultText text-center text-justify">
          {user?.bio || 'Bio not available'}
        </Text>
      </View>
      <View className=" m-1">

        <View className="m-3 flex flex-row flex-wrap justify-between">

          {a.map((info: any, index: any) => (
            <InterestCapsule
            key={index}
              interest={info}
              selectedInterest={selectedInterest}
              setSelectedInterest={setSelectedInterest}
            />
          ))}
        </View>
      </View>
      {PartnerProfile && (
        <View className="">
          <CompatibilityScore name={user?.userName} score={98.20} />
        </View>
      )}
      <View>
        
        {lookingFor && lookingFor.length > 0 && (
          <>
            <Text
              style={{ fontSize: rf(2.5) }}
              className="text-defaultText p-2 ml-2">
              I'm Looking For
            </Text>
            <View className="flex m-3 bg-[#f3f3f3] border border-[#cacaca] rounded-lg flex-row flex-wrap p-2">
              {lookingFor.map((info: any, index: any) => (
                <View
                  key={index}
                  className={`bg-[#fff] m-1 p-3 py-1 rounded-full flex flex-row justify-between items-center`}>
                  <Text
                    style={{ fontSize: rf(1.6) }}
                    className={`text-black`}>{info}</Text>
                </View>
              ))}
            </View>
          </>)}
          {user?.interests && user.interests.length > 0 && (
            <View>
              <Text
                style={{ fontSize: rf(2.5) }}
                className="text-defaultText ml-2 p-2">
                  My Interest
              </Text>
              
                <View className="flex ml-3 mb-10 rounded-lg flex-row flex-wrap">
                  {user.interests.map((info: any, index: any) => (
                    <InterestCapsule
                      index={index}
                      interest={info}
                      selectedInterest={selectedInterest}
                      setSelectedInterest={setSelectedInterest}
                    />
                  ))}
                </View>
            </View>
          )}
      </View> 
      </View>
      );
}
