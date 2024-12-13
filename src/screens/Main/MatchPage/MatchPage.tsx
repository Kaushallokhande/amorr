import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView, BackHandler, Alert} from 'react-native';
import Navbar from '../../../components/Navbar';
import TopBar from '../../../components/MatchPage/TopBar';
import ProfileCard from '../../../components/MatchPage/ProfileCard';
import userIcon from '../../../../assets/AyushProfile.png';

import callApi from '../../../util/api.js';
import {getCurUser} from '../../../util/getUser.js';
import {useNavigationState} from '@react-navigation/native';

const MatchPage = ({navigation}: any) => {
  const [partners, setPartners] = useState<any>([]);
  const [error, setError] = useState<string | null>(null);

  const routeIndex = useNavigationState(state => state.index);

  useEffect(() => {
    const backAction = () => {
      if (routeIndex === 0) {
        Alert.alert('Exit App', 'Do you want to exit the app?', [
          {
            text: 'Cancel',
            onPress: () => null,
            style: 'cancel',
          },
          {
            text: 'Yes',
            onPress: () => BackHandler.exitApp(),
          },
        ]);
        return true; // Prevent default behavior
      }
      return false; // Allow default back navigation for other pages
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    // Cleanup the listener on component unmount
    return () => backHandler.remove();
  }, [routeIndex]);

  useEffect(() => {
    const fetchPartners = async () => {
      console.log('Fetching partners on match page...');
      try {
        const user = await getCurUser();

        if (!user) {
          setError('User ID not found.');
          return;
        }

        const payload = {userID: user?._id};
        console.log(payload, 'payload');
        const data = await callApi(
          '/profile/fetch/by-preference',
          payload,
          'POST',
        );

        console.log(data, "partnerwa"); 
        if (data) {

          const validPartners = data.data?.filter((partner: any) => typeof partner === 'object' && partner !== null);
          if (validPartners?.length > 0) {
            setPartners(validPartners || []);
            console.log('Valid partners:', validPartners, '---------');
          } else {
            setError('No valid partners found.');
          }
        } else {
          console.log('Unexpected data format:', data);
        }
      } catch (error) {
        console.error('Error fetching partners:', error);
        setError('Error fetching partners.');
      }
    };

    fetchPartners();
  }, []);

  return (
    <View className="flex-1">
      <Navbar navigation={navigation} />
      <TopBar profileImg={userIcon} />
      <ScrollView className="pb-[3rem]">
        {error ? (
          <Text>{error}</Text>
        ) : partners.length === 0 ? (
          <Text>No matching profiles found.</Text>
        ) : (
          partners.map((partner: any, index: any) => (
            <ProfileCard key={index} partn={partner?.match} last={index === partners.length - 1} />
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default MatchPage;
function backAction(): boolean | null | undefined {
  throw new Error('Function not implemented.');
}
