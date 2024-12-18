import { View, ScrollView, Text, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import BasicFilter from './BasicFilter';
import AdvancedFilter from './AdvancedFilter';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AuthButton from '../AuthButton';

import { TouchableOpacity } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import callApi from '../../util/api';
import GradientBackground from '../GradientBackground';
import { useNavigation } from '@react-navigation/native';
import { getCurUser } from '../../util/getUser';

export default function Main() {
  const [location, setLocation] = useState<any>();
  const [curUser, setCurUser] = useState();
  const [profile, setProfile] = useState<any>();


  const [finalFilterdata, setFinalFilterData] = useState({
    id: "",
    verified: false,
    exceedDistance: false,
    exceedAge: false,
    distance: 5,
    city: profile?.city,
    language: 'English',
    ageRange: {
      min: 18,
      max: 100,
    },
    specInterests: [],
  });

  useEffect(() => {
    const getUser = async () => {
      const user = await getCurUser()
      setCurUser(user);
      setFinalFilterData((prevData: any) => ({
        ...prevData,
        id: user._id
      }));
    };
    const getUserPreference = async () => {
      console.log(curUser._id, "USER ID");
      try {
        const response = await callApi(`/preference/get`, { userID: curUser?._id }, 'POST');
        if (response.statusCode === 200) {
          console.log(response.data, "PREF RES");
          setFinalFilterData(response.data);
          setFinalFilterData((prevData: any) => ({
            ...prevData,
            distance: response.data?.distance || 10,
            ageRange: {
              min: response.data?.ageRange?.min || 18,
              max: response.data?.ageRange?.max || 25
            },
            preferredGender: response.data?.preferredGender,
            language: response.data?.language || 'English',
            exceedDistance: response.data?.exceedDistance,
            exceedAge: response.data?.exceedAge
          }))
        } else {
          console.error('Failed to fetch user preference:', response);
        }
      } catch (error: any) {
        console.error('Error fetching user preference:', error)
      }
    }
    const getProfile = async () => {
      try {
        const response = await callApi(`/profile/fetch/id`, { profileID: curUser?.profileID }, 'POST');
        if (response?.statusCode === 200) {
          setProfile(response?.data)
          const loc = await getLocation(response.data.location.latitude, response.data.location.longitude);
          setLocation(loc)
          setFinalFilterData((prevData: any) => ({
            ...prevData,
            relationshipPreference: response.data.relationshipPreference,
          }))
        } else {
          console.error('Failed to fetch profile:', response);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    }

    getUser();
    // console.log(JSON.stringify(curUser, null, 2))
    getProfile();
    getUserPreference();
  }, []);

  useEffect(() => {
    console.log(location, "LOCa");
  }, [location]);

  useEffect(() => {
    console.log(finalFilterdata, "FILTER DATA");
  }, [finalFilterdata]);
  const getLocation = async (lat: any, lon: any) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`, {
        headers: {
          'User-Agent': 'ApnaConsultant v0.2 (support@apnaconsultant.in)',
        }
      });
      const data = await response.json();
      return data?.display_name;
    } catch (error) {
      return null;
    }
  }


  const navigation = useNavigation();

  const applyPreference = async () => {
    try {
      const Response = await callApi('/preference/update', finalFilterdata, 'POST');
      console.log(Response, "UPDATE RES");
      console.log(Response.status, "UPDATE STATUS");
      if (Response.statusCode === 200) {
        console.log('Applied preference successfully');
        Alert.alert('Success', 'Preferences applied');
      } else {
        Alert.alert("Error", 'Could not updated the preference');
      }
    } catch (error) {
      console.log(error);
      console.error('Error making API request:', error)
      Alert.alert(
        'Error',
        'An error occurred while updating your preferences.',
      );
    }
  };
  const [viewBasicFilter, setViewBasicFilter] = useState(true); // Default to basic filters
  //const [bg, setBg] = useState('white');
  // console.log(finalFilterdata);
  const toggleBasicFilter = () => {
    setViewBasicFilter(true)
  };

  const toggleAdvancedFilter = () => {
    setViewBasicFilter(false)
  };

  return (
    <ScrollView
      className="p-2 bg-[#FFFFFF] first-letter"
      contentContainerStyle={{ flexGrow: 1 }}>
      <View className=" mb-5 h-[150]">
        <View className="flex-1 mt-4 justify-between flex-row">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon
              name="chevron-left"
              color="black"
              size={50}
              style={{ marginLeft: 5 }}
            />
          </TouchableOpacity>
          <View>
            <Text className="text-defaultText font-semibold translate-y-2 text-2xl pr-16 ">
              Refine your match
            </Text>
          </View>
        </View>

        <View className="justify-evenly flex flex-row items-center">
          <TouchableOpacity
            onPress={toggleBasicFilter}
            className="text-defaultText rounded-2xl flex items-center">
            {/* Linear Gradient for Basic Filters */}
            {viewBasicFilter ? (
              <LinearGradient
                colors={['#994ECC', '#5108C4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ borderRadius: 10 }}>
                <Text className="text-white p-2 ">Basic Filters</Text>
              </LinearGradient>
            ) : (
              <Text className="text-defaultText flex items-center">Basic Filters</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleAdvancedFilter}
            className=" m-2 text-defaultText">
            {/* Linear Gradient for Advanced Filters */}
            {!viewBasicFilter ? (
              <LinearGradient
                colors={['#994ECC', '#5108C4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ borderRadius: 10 }}>
                <Text className="text-white p-2">Advanced Filters</Text>
              </LinearGradient>
            ) : (
              <Text className="text-defaultText">Advanced Filters</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View className="flex-1 border-t">
        <View className="mt-4 p-2"> 
          {viewBasicFilter ? (
            <BasicFilter
              finalFilterdata={finalFilterdata}
              setFinalFilterData={setFinalFilterData}
            />
          ) : (
            <AdvancedFilter
              finalFilterdata={finalFilterdata}
              setFinalFilterData={setFinalFilterData}
            />
          )}
        </View>
        <GradientBackground className='rounded-2xl m-3 mb-4'>
          <TouchableOpacity className="m-2  p-2" onPress={applyPreference}>
            <Text className="text-white text-center">Apply</Text>
          </TouchableOpacity>
        </GradientBackground>
      </View>
    </ScrollView>
  );
}
