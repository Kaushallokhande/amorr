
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

        const payload = {userID: user?._id};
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
  //console.log(partners.length);
  return (
    <View className="flex-1">
      <Navbar navigation={navigation} />
      <TopBar profileImg={userIcon} /> 
      
      <ScrollView>
        {error ? (
          <Text className='text-defaultText'>{error}</Text>
        ) : (
          partners.length === 0 ? (
            <Text className='text-defaultText'>No matching profiles found.</Text>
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

