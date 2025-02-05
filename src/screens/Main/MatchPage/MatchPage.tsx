// import React, {useEffect, useRef, useState} from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   BackHandler,
//   Alert,
//   Dimensions,
//   TouchableOpacity,
// } from 'react-native';
// import Navbar from '../../../components/Navbar';
// import TopBar from '../../../components/MatchPage/TopBar';
// import ProfileCard from '../../../components/MatchPage/ProfileCard';
// import userIcon from '../../../../assets/AyushProfile.png';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';

// import callApi from '../../../util/api.js';
// import {getCurUser} from '../../../util/getUser.js';
// import {useNavigationState} from '@react-navigation/native';
// import NoMatchFound from '../../../AssetsComponents/General/NoMatchFound.tsx';
// import CircularLoader from '../../../components/CircularLoader.tsx';

// const MatchPage = ({navigation}: any) => {
//   const [partners, setPartners] = useState<any>(null);
//   const [user, setCurUser] = useState<any>({});
//   const [curProfile, setCurProfile] = useState<any>(null);
//   const [curUserPref, setCurUserPref] = useState<any>({});
//   const [error, setError] = useState<string | null>(null);
//   // useEffect(() => {
//   //   AsyncStorage.removeItem('userData');
//   // }, []);
//   const scrollViewRef = useRef(null);
//   const {height: screenHeight} = Dimensions.get('window');
//   const {width: SCREEN_WIDTH, height} = Dimensions.get('window');
//   const routeIndex = useNavigationState(state => state.index);
//   useEffect(() => {
//     const backAction = () => {
//       if (routeIndex === 0) {
//         Alert.alert('Exit App', 'Do you want to exit the app?', [
//           {
//             text: 'Cancel',
//             onPress: () => null,
//             style: 'cancel',
//           },
//           {
//             text: 'Yes',
//             onPress: () => BackHandler.exitApp(),
//           },
//         ]);
//         return true;
//       }
//       return false;
//     };
//     const backHandler = BackHandler.addEventListener(
//       'hardwareBackPress',
//       backAction,
//     );
//     return () => backHandler.remove();
//   }, [routeIndex]);

//   useEffect(() => {
//     const getUser = async () => {
//       const userr = await getCurUser();
//       console.log('user:', userr);
//       setCurUser(userr);
//     };
//     const fetchProfile = async () => {
//       const userr = await getCurUser();
//       try {
//         const response = await callApi(
//           '/profile/fetch/id',
//           {profileID: userr?.profileID},
//           'POST',
//         );
//         if (response?.statusCode === 200) {
//           setCurProfile(response.data);
//         }
//       } catch (error) {
//         console.error('Error making API request:', error);
//       }
//     };
//     const getUserPreference = async () => {
//       const userr = await getCurUser();
//       console.log(userr._id, 'USER ID');
//       try {
//         const response = await callApi(
//           '/preference/get',
//           {userID: userr?._id},
//           'POST',
//         );
//         if (response.statusCode === 200) {
//           setCurUserPref(response.data);
//         } else {
//           console.error('Failed to fetch user preference:', response);
//         }
//       } catch (error: any) {
//         console.error('Error fetching user preference:', error);
//       }
//     };
//     const fetchPartners = async () => {
//       console.log('Fetching partners on match page...');
//       const userr = await getCurUser();
//       try {
//         if (!userr) {
//           setError('User ID not found.');
//           return;
//         }
//         console.log(curProfile?.location);
//         const payload = {
//           userID: userr?._id,
//         };
//         console.log(payload, 'payload');
//         const data = await callApi(
//           '/profile/fetch/by-preference',
//           payload,
//           'POST',
//         );
//         if (data) {
//           const validPartners = data.data?.filter(
//             (partner: any) =>
//               typeof partner === 'object' &&
//               partner !== null &&
//               partner.gender === curProfile?.lookingFor,
//           );
//           if (validPartners?.length > 0) {
//             setPartners(validPartners || []);
//           } else {
//             setError('No valid partners found.');
//           }
//         } else {
//           console.log('Unexpected data format:', data);
//         }
//       } catch (error) {
//         console.error('Error fetching partners:', error);
//         setError('Error fetching partners.');
//       }
//     };
//     getUser();
//     fetchProfile();
//     getUserPreference();
//     fetchPartners();
//   }, []);

//   return (
//     <View className="flex-1 bg-white">
//       <Navbar
//         navigation={navigation}
//         userImage={curProfile?.userPhotos[0]?.url || null}
//       />
//       <TopBar profileImg={userIcon} />
//       <ScrollView
//         ref={scrollViewRef}
//         showsVerticalScrollIndicator={false}
//         snapToInterval={height * 0.94}
//         decelerationRate="fast"
//         className="mt-2">
//         {error ? (
//           <View
//             style={{
//               height: hp('70%'),
//               justifyContent: 'center',
//               alignItems: 'center',
//             }}>
//             <NoMatchFound height={hp('40%')} width={wp('90%')} />
//           </View>
//         ) : !partners ? (
//           <View
//             style={{
//               height: hp('70%'),
//               justifyContent: 'center',
//               alignItems: 'center',
//             }}>
//             <CircularLoader color="#5108C4" />
//           </View>
//         ) : partners.length === 0 ? (
//           <View
//             style={{
//               height: hp('70%'),
//               justifyContent: 'center',
//               alignItems: 'center',
//             }}>
//             <NoMatchFound height={hp('40%')} width={wp('90%')} />
//           </View>
//         ) : (
//           partners.map((partner: any, index: any) => (
//             <ProfileCard
//               key={index}
//               partn={partner?.match}
//               last={index === partners.length - 1}
//             />
//           ))
//         )}
//       </ScrollView>
//     </View>
//   );
// };

// export default MatchPage;
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Animated,
  Alert,
  FlatList,
  BackHandler,
  Dimensions,
} from 'react-native';
import Navbar from '../../../components/Navbar';
import TopBar from '../../../components/MatchPage/TopBar';
import ProfileCard from '../../../components/MatchPage/ProfileCard';
import userIcon from '../../../../assets/AyushProfile.png';
import callApi from '../../../util/api.js';
import {getCurUser} from '../../../util/getUser.js';
import {useNavigationState} from '@react-navigation/native';
import NoMatchFound from '../../../AssetsComponents/General/NoMatchFound.tsx';
import CircularLoader from '../../../components/CircularLoader.tsx';
import getProfile from '../../../util/getProfile.js';

const {height} = Dimensions.get('window');

const MatchPage = ({navigation}: any) => {
  const [partners, setPartners] = useState<any[]>([]);
  const [curProfile, setCurProfile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const flatListRef = useRef<FlatList<any>>(null);
  const routeIndex = useNavigationState(state => state.index);
  const scrollY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const backAction = () => {
      if (routeIndex === 0) {
        Alert.alert('Exit App', 'Do you want to exit the app?', [
          {text: 'Cancel', onPress: () => null, style: 'cancel'},
          {text: 'Yes', onPress: () => BackHandler.exitApp()},
        ]);
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [routeIndex]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = await getCurUser();
        const profile = await getProfile(user.profileID);
        setCurProfile(profile);
        if (!user) {
          setError('User not found.');
          return;
        }

        const response = await callApi(
          '/profile/fetch/by-preference',
          {userID: user._id},
          'POST',
        );
        if (response?.data) {
          setPartners(response.data);
          console.log('partner', response.data);
        } else {
          setError('No matches found.');
        }
      } catch (error) {
        console.error('Error fetching partners:', error);
        setError('Error fetching partners.');
      }
    };

    fetchData();
  }, []);

  return (
    <View className="flex-1 bg-white">
      <Navbar
        navigation={navigation}
        userImage={curProfile?.userPhotos?.[0]?.url || null}
      />
      <TopBar profileImg={userIcon} />

      {error ? (
        <View className="flex-1 justify-center items-center">
          <NoMatchFound />
        </View>
      ) : partners.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <CircularLoader color="#5108C4" />
        </View>
      ) : (
        <Animated.FlatList
          ref={flatListRef}
          data={partners}
          keyExtractor={item => item._id.toString()}
          renderItem={({item}) => <ProfileCard partn={item.match} />}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          decelerationRate="fast"
          snapToAlignment="center"
          snapToInterval={height}
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {y: scrollY}}}],
            {useNativeDriver: false},
          )}
        />
      )}
    </View>
  );
};

export default MatchPage;
