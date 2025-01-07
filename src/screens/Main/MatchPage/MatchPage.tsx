import React, {useEffect, useRef, useState} from 'react';
import {View, Text, ScrollView, BackHandler, Alert, Dimensions, TouchableOpacity} from 'react-native';
import Navbar from '../../../components/Navbar';
import TopBar from '../../../components/MatchPage/TopBar';
import ProfileCard from '../../../components/MatchPage/ProfileCard';
import userIcon from '../../../../assets/AyushProfile.png';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

import callApi from '../../../util/api.js';
import {getCurUser} from '../../../util/getUser.js';
import {useNavigationState} from '@react-navigation/native';
import NoMatchFound from '../../../AssetsComponents/General/NoMatchFound.tsx';

const MatchPage = ({navigation}: any) => {
  const [partners, setPartners] = useState<any>([]);
  const [user, setCurUser] = useState<any>({});
  const [curProfile, setCurProfile] = useState<any>({});
  const [curUserPref, setCurUserPref] = useState<any>({});
  const [error, setError] = useState<string | null>(null);
  const { width: SCREEN_WIDTH, height } = Dimensions.get('window');


  const scrollViewRef = useRef(null);
  const { height: screenHeight } = Dimensions.get('window');
  const itemHeight = screenHeight * 0.7; // Assuming each profile occupies 70% of the screen height
  const paddingVertical = (screenHeight - itemHeight) / 2; // Padding to center the item

  const scrollToIndex = (index) => {
    if (scrollViewRef.current) {
      const yOffset = index * itemHeight; // Calculate offset for the item
      scrollViewRef.current.scrollTo({
        y: yOffset,
        animated: true,
      });
    }
  };

  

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
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    // Cleanup the listener on component unmount
    return () => backHandler.remove();
  }, [routeIndex]);

  useEffect(() => {
    const getUser = async () => {
      const userr = await getCurUser();
      console.log('user:', userr);
      setCurUser(userr);
    }
    const fetchProfile = async () => {
      const userr = await getCurUser();
      try {
        const response = await callApi('/profile/fetch/id', {profileID: userr?.profileID}, 'POST');
        if (response?.statusCode === 200) {
          setCurProfile(response.data);
        }
      } catch (error) {
        console.error('Error making API request:', error);
      }
    }
    const getUserPreference = async () => {
      const userr = await getCurUser();
      console.log(userr._id, "USER ID");
      try {
        const response = await callApi(`/preference/get`, { userID: userr?._id }, 'POST');
        if (response.statusCode === 200) {
          // console.log(response.data, "PREF RES");
          setCurUserPref(response.data);
        } else {
          console.error('Failed to fetch user preference:', response);
        }
      } catch (error: any) {
        console.error('Error fetching user preference:', error)
      }
    }
    const fetchPartners = async () => {
      console.log('Fetching partners on match page...');
      const userr = await getCurUser();
      try {
        if (!userr) {
          setError('User ID not found.');
          return;
        }
        console.log(curProfile?.location);
        const payload = {
          userID: userr?._id
        }
        console.log(payload, 'payload');
        const data = await callApi(
          '/profile/fetch/by-preference',
          payload,
          'POST',
        );

        // console.log(data, "partnerwa");
        if (data) {

          const validPartners = data.data?.filter((partner: any) => typeof partner === 'object' && partner !== null && partner.gender === curProfile?.lookingFor);
          if (validPartners?.length > 0) {
            setPartners(validPartners || []);
            // console.log('Valid partners:', validPartners);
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

    getUser();
    fetchProfile(); 
    getUserPreference();
    fetchPartners();
  }, []);

  return (
    <View className="flex-1 bg-white">
      <Navbar navigation={navigation} />
      <TopBar profileImg={userIcon} />
      <ScrollView 
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        snapToInterval={height*0.94}
        decelerationRate="fast"
        className="mt-2">
        {error ? (
          // <Text>{error}</Text>
          <View 
            style={{
              height: hp('70%'),
              justifyContent: "center",
              alignItems: "center"
            }}>
            <NoMatchFound height= {hp('40%')} width= {wp('90%')}/>
          </View>
        ) : partners.length !== 0 ? (
          <View 
            style={{
              height: hp('70%'),
              justifyContent: "center",
              alignItems: "center"
            }}>
            <NoMatchFound height= {hp('40%')} width= {wp('90%')}/>
          </View>
        ) : (
          partners.map((partner: any, index: any) => (
            <View 
              style={{ paddingBottom: hp('15%') }}>
              <ProfileCard key={index} partn={partner?.match} last={index === partners.length - 1} />
            </View>
            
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
