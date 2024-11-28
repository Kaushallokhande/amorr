import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import Navbar from '../../../components/Navbar';
import TopBar from '../../../components/MatchPage/TopBar';
import ProfileCard from '../../../components/MatchPage/ProfileCard';
import userIcon from '../../../../assets/AyushProfile.png';
import AsyncStorage from '@react-native-async-storage/async-storage';
import callApi from '../../../util/api.js';  // Assuming the API function is saved here
import { getCurUser } from '../../../util/getUser.js';

const MatchPage = ({ navigation }: any) => {
  const [partners, setPartners] = useState<any>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const user = await getCurUser();

        if (!user) {
          setError('User ID not found.');
          return;
        }

        const payload = { userID: user?._id };
        console.log(payload, "payload")
        const data = await callApi(
          '/profile/fetch/by-preference',
          payload,
          'POST',
        )

        console.log(data, "partnerwa")
        // console.log('API response:', data)

        if (data) {
          // console.log('Data is an array:', data.data);
          const validPartners = data.data?.filter((partner: any) => typeof partner === 'object' && partner !== null);
          if (validPartners?.length > 0) {
            setPartners(validPartners || []);
            console.log('Valid partners:', validPartners, "---------");
          } else {
            setError('No valid partners found.');
          }
        } else {
          console.log('Unexpected data format:', data);
          // setError('Unexpected data format received.');
        }
      } catch (error) {
        console.error('Error fetching partners:', error);
        setError('Error fetching partners.');
      }
    };

    fetchPartners()
  }, []);

  // useEffect(() => {
  //   AsyncStorage.setItem('userData', "nan");
  // }, []);

  return (
<<<<<<< HEAD
//     <View className="flex-1">
//       <Navbar navigation={navigation} />
//       <TopBar profileImg={userIcon} />
//       <ScrollView>
//         {error ? (
//           <Text>{error}</Text>
//         ) : (
//           partners.length === 0 ? (
//             <Text>No matching profiles found.</Text>
//           ) : (
//             partners.map((partner: any, index: any) => (
//               <View key={index} className={`${partners.length > 1 && 'mb-[20px]'}`}>
//                 {partner ? (
//                   <ProfileCard partn={partner?.match} />
//                 ) : (
//                   <Text>Invalid partner data.</Text>
//                 )}
//               </View>
//             ))
//           )
//         )}
//       </ScrollView>
//     </View>
=======
    <View className="flex-1">
      <Navbar navigation={navigation} />
      <TopBar profileImg={userIcon} />
      <ScrollView>
        {error ? (
          <Text>{error}</Text>
        ) : (
          partners.length === 0 ? (
            <Text>No matching profiles found.</Text>
          ) : (
            partners.map((partner: any, index: any) => (
              <ProfileCard key={index} partn={partner?.match} />
            ))
          )
        )}
      </ScrollView>
    </View>
>>>>>>> e29140d0176975145024a507067fcfa676e186a1
  );
};

export default MatchPage;

// import React, { useEffect, useState } from 'react';
// import { View, Text, ScrollView } from 'react-native';
// import Navbar from '../../../components/Navbar';
// import TopBar from '../../../components/MatchPage/TopBar';
// import ProfileCard from '../../../components/MatchPage/ProfileCard';
// import userIcon from '../../../../assets/AyushProfile.png';
// import callApi from '../../../util/api'; // Assuming the API function is saved here
// import { getCurUser } from '../../../util/getUser';

// const MatchPage = ({ navigation }: any) => {
//   const [partners, setPartners] = useState<any[]>([]);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchPartners = async () => {
//       try {
//         const user = await getCurUser();
//         if (!user?._id) {
//           setError('User ID not found.');
//           return;
//         }

//         const payload = { userID: user._id };
//         console.log('Payload:', payload);

//         const data = await callApi('/profile/fetch/by-preference', payload, 'POST');
//         console.log('API Response:', JSON.stringify(data, null, 2));

//         if (data && Array.isArray(data.data)) {
//           const validPartners = data.data.filter((partner: any) => partner?.profileID);
//           if (validPartners.length > 0) {
//             setPartners(validPartners);
//             console.log('Valid Partners:', validPartners);
//           } else {
//             setError('No matching profiles found.');
//           }
//         } else {
//           setError('Unexpected data format received.');
//         }
//       } catch (error) {
//         console.error('Error fetching partners:', error);
//         setError('Error fetching partners.');
//       }
//     };

//     fetchPartners();
//   }, []);

//   return (
//     <View className="flex-1">
//       <Navbar navigation={navigation} />
//       <TopBar profileImg={userIcon} />
//       <ScrollView>
//         {error ? (
//           <Text>{error}</Text>
//         ) : partners.length === 0 ? (
//           <Text>No matching profiles found.</Text>
//         ) : (
//           partners.map((partner) => (
//             <ProfileCard key={partner?.profileID} partn={partner?.profileID} />
//           ))
//         )}
//       </ScrollView>
//     </View>
//   );
// };

// export default MatchPage;
