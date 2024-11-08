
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

        if (!user?._id) {
          setError('User ID not found.');
          return;
        }

        const payload = { userID: user?._id };
        const data = await callApi('/profile/fetch/by-preference', payload, 'POST');

        // console.log('API response:', data)

        if (data) {
          // console.log('Data is an array:', data.data);
          const validPartners = data.data.filter((partner: any) => typeof partner === 'object' && partner !== null);
          
          if (validPartners.length > 0) {
            setPartners(validPartners || []);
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

  return (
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
              <View key={index} className={`${partners.length > 1 && 'mb-[20px]'}`}>
                {partner ? (
                  <ProfileCard partn={partner?.match} />
                ) : (
                  <Text>Invalid partner data.</Text>
                )}
              </View>
            ))
          )
        )}
      </ScrollView>
    </View>
  );
};

export default MatchPage;


    // import React, { useEffect } from 'react';
    // import { View, Text, ScrollView } from 'react-native';
    // import Navbar from '../../../components/Navbar';
    // import TopBar from '../../../components/MatchPage/TopBar';
    // import ProfileCard from '../../../components/MatchPage/ProfileCard';
    
    // import userIcon from '../../../../assets/AyushProfile.png';
    // import partnerImg1 from '../../../../assets/partner1.jpeg';
    // import partnerImg2 from '../../../../assets/partner2.jpg';
    // import partnerImg3 from '../../../../assets/partner3.jpg';
    // import AsyncStorage from '@react-native-async-storage/async-storage';
    
    // const MatchPage = ({ navigation }: any) => {
    //   const partners = [
    //     {
    //       _id: '671f0dfff79901a60b9970e8',
    //       profileID: '671bf00ce8f01669ad68c561',
    //       name: 'Ayush Awasthi',
    //       profileImg: userIcon,
    //       dob: '23/08/2004',
    //       currLocation: 'Lucknow, Uttar Pradesh',
    //       bio: 'I am the guy who is gonna fucking develop this app within next two weeks till its full.',
    //       images: [
    //         {
    //           label: 'one',
    //           src: partnerImg1,
    //         },
    //         {
    //           label: 'two',
    //           src: partnerImg2,
    //         },
    //         {
    //           label: 'three',
    //           src: partnerImg3,
    //         },
    //       ],
    //     },
    //     {
    //       _id: '671f0dfff79901a60b9970e8',
    //       profileID: '671bf00ce8f01669ad68c561',
    //       name: 'Ayush',
    //       profileImg: userIcon,
    //       dob: '23/08/2004',
    //       currLocation: 'Lucknow, Uttar Pradesh',
    //       bio: 'I am the guy who is gonna fucking develop this app within next two weeks till its full.',
    //       images: [
    //         {
    //           label: 'one',
    //           src: partnerImg1,
    //         },
    //         {
    //           label: 'two',
    //           src: partnerImg2,
    //         },
    //         {
    //           label: 'three',
    //           src: partnerImg3,
    //         },
    //       ],
    //     },
    //   ];
    
    
    
    //   // useEffect(() => {
    //   //   AsyncStorage.clear();
    //   // }, []);
    
    //   return (
    //     <View className="flex-1">
    //       <Navbar navigation={navigation} />
    //       <TopBar profileImg={userIcon} />
    //       <ScrollView>
    //         {partners.map((partner: any, index: any) => (
    //           <View key={index} className={`${partners.length > 1 && 'mb-[20px]'}`}>
    //             <ProfileCard partner={partner} />
    //           </View>
    //         ))}
    //       </ScrollView>
    //     </View>
    //   );
    // };
    
    // export default MatchPage;
    
    
    
    // import React, { useEffect, useState } from 'react';
    // import { View, Text, ScrollView } from 'react-native';
    // import Navbar from '../../../components/Navbar';
    // import TopBar from '../../../components/MatchPage/TopBar';
    // import ProfileCard from '../../../components/MatchPage/ProfileCard';
    // import userIcon from '../../../../assets/AyushProfile.png';
    // import AsyncStorage from '@react-native-async-storage/async-storage';
    // import callApi from '../../../util/api.js';  // Assuming the API function is saved here
    // import { getCurUser } from '../../../util/getUser.js';
    
    // const MatchPage = ({ navigation }: any) => {
    //   const [partners, setPartners] = useState<any>();
    
    //   useEffect(() => {
    //     const fetchPartners = async () => {
    //       console.log("fetching partners");
    //       try {
    //         console.log("try 1");
    //         // Assuming that userID is stored in AsyncStorage or passed as a prop
    //         const user = await getCurUser(); 
    //         console.log(user);
    
    //         if (user) {
    //           const payload = { userID: user?._id }
    //           const data = await callApi('/profile/fetch/by-preference', payload, 'POST');
              
    //           if (data.statusCode === 200) {
    //             console.log(data);
    //             setPartners(data?.data);
    //           } else {
    //             console.log(data)
    //             console.log('No partners found.');
    //           }
    //         }
    //       } catch (error) {
    //         console.error('Error fetching partners:', error);
    //       }
    //     };
    
    //     fetchPartners();
    //   }, []);
    
    //   return (
    //     <View className="flex-1">
    //       <Navbar navigation={navigation} />
    //       <TopBar profileImg={userIcon} />
    //       <ScrollView>
    //         {partners?.length === 0 ? (
    //           <Text>No matching profiles found.</Text>
    //         ) : (
    //           partners?.map((partner: any, index: any) => (
    //             <View key={index} className={`${partners?.length > 1 && 'mb-[20px]'}`}>
    //               <ProfileCard partner={partner} />
    //             </View>
    //           ))
    //         )}
    //       </ScrollView>
    //     </View>
    //   );
    // };
    
    // export default MatchPage;
    
    
    // import React, { useEffect, useState } from 'react';
    // import { View, Text, ScrollView } from 'react-native';
    // import Navbar from '../../../components/Navbar';
    // import TopBar from '../../../components/MatchPage/TopBar';
    // import ProfileCard from '../../../components/MatchPage/ProfileCard';
    // import userIcon from '../../../../assets/AyushProfile.png';
    // import AsyncStorage from '@react-native-async-storage/async-storage';
    // import callApi from '../../../util/api.js';  // Assuming the API function is saved here
    // import { getCurUser } from '../../../util/getUser.js';
    
    // const MatchPage = ({ navigation }: any) => {
    //   const [partners, setPartners] = useState<any[]>([]);
    //   const [error, setError] = useState<string | null>(null);
    
    //   useEffect(() => {
    //     const fetchPartners = async () => {
    //       try {
    //         // const userID = await AsyncStorage.getItem('userID');  // Adjust accordingly
    //         const user = await getCurUser(); 
    
    //         if (!user?._id) {
    //           setError('User ID not found.');
    //           return;
    //         }
    
    //         const payload = { userID: user?._id };
    //         const data = await callApi('/profile/fetch/by-preference', payload, 'POST');
    
    //         if (data && data.data) {
    //           setPartners(data.data);
    //         } else {
    //           console.log('No partners found.');
    //           setError('No partners found.');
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
    //         ) : (
    //           partners.length === 0 ? (
    //             <Text>No matching profiles found.</Text>
    //           ) : (
    //             partners.map((partner: any, index: any) => (
    //               <View key={index} className={`${partners.length > 1 && 'mb-[20px]'}`}>
    //                 <ProfileCard partner={partner} />
    //               </View>
    //             ))
    //           )
    //         )}
    //       </ScrollView>
    //     </View>
    //   );
    // };
    
    // export default MatchPage;
    
    
    
    
    
    
    
    
    
    // import React, { useEffect, useState } from 'react';
    // import { View, Text, ScrollView } from 'react-native';
    // import Navbar from '../../../components/Navbar';
    // import TopBar from '../../../components/MatchPage/TopBar';
    // import ProfileCard from '../../../components/MatchPage/ProfileCard';
    // import userIcon from '../../../../assets/AyushProfile.png';
    // import AsyncStorage from '@react-native-async-storage/async-storage';
    // import callApi from '../../../util/api.js';  // Assuming the API function is saved here
    // import { getCurUser } from '../../../util/getUser.js';
    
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
    
    //         const payload = { userID: user?._id };
    //         const data = await callApi('/profile/fetch/by-preference', payload, 'POST');
    
    //         if (data && data.data) {
    //           // setPartners(data?.data);
    //           console.log(data?.data)
    //         } else {
    //           console.log('No partners found.');
    //           setError('No partners found.');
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
    //         ) : (
    //           partners.length === 0 ? (
    //             <Text>No matching profiles found.</Text>
    //           ) : (
    //             partners.map((partner: any, index: any) => (
    //               <View key={index} className={`${partners.length > 1 && 'mb-[20px]'}`}>
    //                 {partner ? (
    //                   <ProfileCard partner={partner} />
    //                 ) : (
    //                   <Text>Invalid partner data.</Text>
    //                 )}
    //               </View>
    //             ))
    //           )
    //         )}
    //       </ScrollView>
    //     </View>
    //   );
    // };
    
    // export default MatchPage;
    
    
