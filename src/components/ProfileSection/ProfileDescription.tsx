import React, { useReducer, useState } from 'react';
import { View, Text, Image } from 'react-native';
import CompatibilityScore from './CompatibilityScore';
import InterestCapsule from '../InterestSection/InterestCapsuleDisplay';
import PremiumBtn from '../../../assets/PremiumIcon.png';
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
  return (
    <View>
      <View className=" flex flex-row justify-center">
        <Text className="text-defaultText text-2xl font-bold text-center">
          {user?.userName || user?.username}
        </Text>
        <Image className="ml-2 w-8 h-8" source={PremiumBtn} />
      </View>

      <Text className="text-center pt-1 text-defaultText">
        {user?.city}
      </Text>

      <View className="m-2 mt-0 p-1">
        <Text className="text-defaultText text-center">
          {user?.bio || 'Bio not available'}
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
          <CompatibilityScore name={user?.userName} score={98.20} />
        </View>
      )}
      <View>
        <Text className="text-defaultText p-2 ml-2 text-2xl">
          Highlights About Me
        </Text>
        {lookingFor && lookingFor.length > 0 && (
          <View className="flex m-3 bg-[#f3f3f3] border border-[#cacaca] rounded-lg flex-row flex-wrap p-2">
            {lookingFor.map((info: any, index: any) => (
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
        {user?.interests && user.interests.length > 0 && (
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
        )}
      </View>
      {/* <View>
        <PhotoGallery
          PersonalUserPhotos={user?.userPhotos?.length}
          ph={user?.userPhotos}
          pr={user?.promptsAnswers}
          profileId={user?._id}
        />
      </View> */}
    </View>
  );
}


























// import React, { useReducer, useState } from 'react';
// import { View, Text, Image } from 'react-native';
// import CompatibilityScore from './CompatibilityScore';
// import InterestCapsule from '../InterestSection/InterestCapsuleDisplay';
// import PremiumBtn from '../../../assets/PremiumIcon.png';
// import PhotoGallery from './PhotoGallery';
// export default function ProfileDescription({
//   curUserProfile,
//   PartnerProfile,
//   user,
//   userr,
// }: any) {
//   const [selectedInterest, setSelectedInterest] = useState([]);
//   const [curUser, setCurUser] = useState(userr);

//   console.log(user, "FROM PROFILE DESCRIPTION");

//   const getInterest = (code: any) => user?.specInterests?.find(
//     (specInterest: any) =>
//       specInterest.code === code
//   );

//   function getScoreByMatchId(matchId: any) {
//     if (curUserProfile?.preferredProfiles) {
//       for (const profile of curUserProfile?.preferredProfiles) {
//         if (profile.match === matchId) {
//           return profile.score;
//         }
//       }
//     }
//     return null;
//   }


//   const lookingFor = [
//     getInterest('own_pet')?.answer,
//     getInterest('travel_frequency')?.answer,
//     getInterest('fitness')?.answer,
//     getInterest('political_views')?.answer,
//     getInterest('music_taste')?.answer,
//     getInterest('movie_genre')?.answer
//   ]

//   const a = [
//     `📏 ${user?.height} cm`,
//     `🍷${getInterest('drink')?.answer}`,
//     `🚬${getInterest('smoking')?.answer}`,
//     `${user?.gender === 'f'
//       ? '♀️ Women'
//       : user?.gender === 'm'
//         ? '♂️ Man'
//         : user?.gender === 'o'
//           ? 'Non-Binary'
//           : null
//     }`,
//     `${getInterest('kids')?.answer}`,
//     `${getInterest('diet')?.answer}`,
//     `${getInterest('religion')?.answer}`,
//   ];
//   return (
//     <View>
//       <View className=" flex flex-row justify-center">
//         <Text className="text-defaultText text-2xl font-bold text-center">
//           {user?.userName || user?.username}
//         </Text>
//         <Image className="ml-2 w-8 h-8" source={PremiumBtn} />
//       </View>

//       <Text className="text-center pt-1 text-defaultText">
//         {user?.city}
//       </Text>

//       <View className="m-2 mt-0 p-1">
//         <Text className="text-defaultText text-center">
//           {user?.bio || 'Bio not available'}
//         </Text>
//       </View>

//       <View className=" m-1">

//         <View className="m-3 flex flex-row flex-wrap">

//           {a.map((info: any, index: any) => (
//             <InterestCapsule
//               index={index}
//               interest={info}
//               selectedInterest={selectedInterest}
//               setSelectedInterest={setSelectedInterest}
//             />
//           ))}
//         </View>
//       </View>
//       {PartnerProfile && (
//         <View className="">
//           <CompatibilityScore name={user?.userName} score={getScoreByMatchId(user?._id)} />
//         </View>
//       )}
//       <View>
//         <Text className="text-defaultText p-2 ml-2 text-2xl">
//           Highlights About Me
//         </Text>
//         {lookingFor && lookingFor.length > 0 && (
//           <View className="flex m-3 bg-[#f3f3f3] border border-[#cacaca] rounded-lg flex-row flex-wrap p-2">
//             {lookingFor.map((info: any, index: any) => (
//               <View
//                 key={index}
//                 className={`bg-[#fff] m-1 p-3 py-1 rounded-full flex flex-row justify-between items-center`}>
//                 <Text className={`text-black`}>{info}</Text>
//               </View>
//             ))}
//           </View>
//         )}
//       </View>
//       <View>
//         <Text className="text-defaultText ml-2 p-2 text-2xl">My Interest</Text>
//         {user?.interests && user.interests.length > 0 && (
//           <View className="flex ml-3 mb-10 rounded-lg flex-row flex-wrap">
//             {user.interests.map((info: any, index: any) => (
//               <InterestCapsule
//                 index={index}
//                 interest={info}
//                 selectedInterest={selectedInterest}
//                 setSelectedInterest={setSelectedInterest}
//               />
//             ))}
//           </View>
//         )}
//       </View>
//       {/* <View>
//         <PhotoGallery
//           PersonalUserPhotos={user?.userPhotos?.length}
//           ph={user?.userPhotos}
//           pr={user?.promptsAnswers}
//           profileId={user?._id}
//         />
//       </View> */}
//     </View>
//   );
// }
