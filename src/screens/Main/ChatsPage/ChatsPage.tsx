import {View, Text, Image, TouchableOpacity, TextInput} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Octicons';
import amorrCoin from '../../../../assets/amorrCoin.png';
import addStory from '../../../../assets/addStory.png';
import {ScrollView} from 'react-native';
import Navbar from '../../../components/Navbar';
import {getCurUser} from '../../../util/getUser';
import {isDate, set} from 'date-fns';
import getProfile from '../../../util/getProfile';
import callApi from '../../../util/api';
import RequestCard from './RequestCard';
import MatchCard from './MatchCard';

export default function ChatsPage({navigation}: any) {
  const [curUser, setCurUser] = useState<any>();
  const [curProfile, setCurProfile] = useState<any>({});
  const [curCoins, setCurCoins] = useState<any>(208);
  const [chatsTab, setChatsTab] = useState<any>(true);
  const [requests, setRequests] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [matches, setMatches] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const user = await getCurUser();
        console.log('curUser:', user);
        setCurUser(user);
        if (user && user?.profileID) {
          const profileData = await getProfile(user.profileID);
          console.log('curProfile:', profileData);
          setCurProfile(profileData);

          const pendingPayload = {profileId: user.profileID, status: 'pending'};
          const pendingResponse = await callApi(
            `/swipe/get_matches_by_status`,
            pendingPayload,
            'POST',
          );
          if (pendingResponse?.statusCode === 200) {
            console.log('user match requests:', pendingResponse.data);
            setRequests(pendingResponse.data);
          }

          const acceptedPayload = {
            profileId: user.profileID,
            status: 'accepted',
          };
          const acceptedResponse = await callApi(
            `/swipe/get_matches_by_status`,
            acceptedPayload,
            'POST',
          );
          if (acceptedResponse?.statusCode === 200) {
            console.log('User matches received:', acceptedResponse.data);
            setMatches(acceptedResponse.data);
          }
        }
      } catch (error) {
        console.error('Error in fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const [stories, setStories] = useState<any>([
    {
      userName: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      viewed: false,
    },
    {
      userName: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      viewed: true,
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      viewed: false,
    },
    {
      userName: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      viewed: false,
    },
    {
      userName: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      viewed: false,
    },
    {
      userName: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      viewed: false,
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      viewed: false,
    },
    {
      userName: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      viewed: false,
    },
  ]);

  // useEffect(() => {
  //   const getCurrentUser = () => {
  //     setCurUser(getCurUser());
  //   }
  //   getCurrentUser();
  // }, []);

  const getRelativeTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return `${date.toLocaleString('default', {
        month: '2-digit',
      })}/${date.toLocaleString('default', {
        day: '2-digit',
      })}/${date.getFullYear()}`;
    }
  };

  const checkMsg = (msg: any) => {
    if (msg?.length > 1) {
      return (
        <Text className="text-defaultText flex flex-row items-center">
          <Icon2 name="dot-fill" color={'#651BC7'} size={12} /> {msg.length} new
          messages
        </Text>
      );
    } else {
      if (msg[0]?.sender === curUser?.username) {
        return 'You: ' + msg[0].message;
      } else {
        if (!msg[0].read) {
          return (
            <Text className="text-defaultText flex flex-row items-center">
              <Icon2 name="dot-fill" color={'#651BC7'} size={12} />{' '}
              {msg[0].message}
            </Text>
          );
        } else {
          return msg[0].message;
        }
      }
    }
  };

  return (
    <View className="flex-1 pb-[100px]">
      <Navbar navigation={navigation} />
      <View className="flex flex-row items-center justify-between p-8 pb-4">
        <Text className="text-defaultText text-[22px] font-[500]">
          {curUser?.username}
        </Text>
        <View className="flex flex-row items-center gap-[10px]">
          <Icon name="information" color={'#3B3535'} size={30} />
          <Image source={amorrCoin} className="w-[30px] h-[30px]" />
          <Text className="text-defaultText text-[22px]">{curCoins}</Text>
        </View>
      </View>
      <View className="p-4 pt-0 border-b border-gray-400">
        <View className="border border-gray-400 mx-auto w-[95%] flex flex-row items-center rounded-full p-0 px-3">
          <Icon2 name="search" color={'#3B3535'} size={20} />
          <TextInput
            placeholder="Search"
            placeholderTextColor="gray"
            className="text-black p-1 ml-3 justify-center w-full"
          />
        </View>
        {/* <View className="">
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            className="pt-4">
            <View className="flex flex-row items-center justify-between p-4 gap-[20px]">
              <TouchableOpacity className=" border-gray-400 flex items-center justify-center w-[70px] h-[70px]">
                <Icon name="plus" color={'#3B3535'} size={30} />
                <Image
                  source={addStory}
                  className="w-[70px] h-[70px] absolute rounded-full"
                />
              </TouchableOpacity>
              {stories.map((user: any, index: any) => (
                <TouchableOpacity
                  key={index}
                  className={`flex flex-col items-center justify-center rounded-full border-[3px] ${!user.viewed ? 'border-[#651BC7]' : 'border-gray-400'
                    }`}>
                  <Image
                    source={{ uri: user.image }}
                    className={`w-[70px] h-[70px] rounded-full`}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View> */}
        <View className="border-2 border-blueText w-[75%] h-[45px] rounded-2xl mx-auto my-4 flex flex-row items-center">
          <View
            className={`absolute h-full w-full flex ${
              chatsTab ? 'flex-row' : 'flex-row-reverse'
            }`}>
            <View className="h-full w-1/2 bg-blueText rounded-xl"></View>
          </View>
          <TouchableOpacity
            className="w-1/2 h-full flex items-center justify-center"
            onPress={() => setChatsTab(true)}>
            <Text
              className={`${
                !chatsTab ? 'text-defaultText' : 'text-white'
              } text-[16px]`}>
              Chats
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="w-1/2 h-full flex items-center justify-center"
            onPress={() => setChatsTab(false)}>
            <Text
              className={`${
                chatsTab ? 'text-defaultText' : 'text-white'
              } text-[16px]`}>
              Requests
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* {chatsTab ? <ScrollView className="p-4 pt-0">
        {matches.map((match: any, index: any) => (
          <MatchCard key={index} index={index} match={match} navigation={navigation} /> 
        ))}
      </ScrollView> :
        (requests?.length > 0 ? (<ScrollView className="p-4 pt-0">
          {requests.map((match: any, index: any) => (
            <RequestCard key={index} index={index} match={match} navigation={navigation} />
          ))} 
        </ScrollView>) : (<View className="w-full h-1/2 flex items-center justify-center">
          <Text className="text-defaultText font-bold">No requests to show</Text>
        </View>))} */}

      <View className="flex-1 p-4">
        {chatsTab ? (
          // Display Matches
          <ScrollView>
            {matches.length > 0 ? (
              matches.map((match: any, index: any) => (
                <MatchCard key={index} match={match} navigation={navigation} />
              ))
            ) : (
              <Text className="text-gray-500 text-center mt-4">
                No matches yet.
              </Text>
            )}
          </ScrollView>
        ) : (
          // Display Requests
          <ScrollView>
            {requests.length > 0 ? (
              requests.map((request: any, index: any) => (
                <RequestCard
                  key={index}
                  match={request}
                  navigation={navigation}
                />
              ))
            ) : (
              <Text className="text-gray-500 text-center mt-4">
                No requests at the moment.
              </Text>
            )}
          </ScrollView>
        )}
      </View>
    </View>
  );
}
