import {View, Text, Image, TouchableOpacity, TextInput} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Octicons';
import amorrCoin from '../../../../assets/amorrCoin.png';

import {ScrollView} from 'react-native';
import Navbar from '../../../components/Navbar';
import {getCurUser} from '../../../util/getUser';

import getProfile from '../../../util/getProfile';
import callApi from '../../../util/api';
import RequestCard from './RequestCard';
import MatchCard from './MatchCard';
import ChatCard from './ChatCard';

export default function ChatsPage({navigation}: any) {
  const [curUser, setCurUser] = useState<any>();
  const [curProfile, setCurProfile] = useState<any>({});
  const [curCoins, setCurCoins] = useState<any>(208);
  const [chatsTab, setChatsTab] = useState<any>(true);
  const [requests, setRequests] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [matches, setMatches] = useState<any>([]);
  const [allChats, setAllChats] = useState<any>([]);
  const [filteredMatches, setFilteredMatches] = useState<any>([]);
  const [selectedChat, setSelectedChat] = useState<any>([]);
  const [GroupName, setGroupName] = useState('');

  useEffect(() => {
    setMatches([]);
    const fetchData = async () => {
      setLoading(true);
      try {
        const user = await getCurUser();
        console.log('curUser:', user);
        console.log(user.profileID);
        console.log('userID', user._id);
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
          const fetchAllChats = await callApi(
            '/chat/allchats',
            {userId: user._id},
            'POST',
          );
          if (fetchAllChats?.statusCode === 200) {
            console.log('fetchAllChats:', fetchAllChats.data);
            setAllChats(fetchAllChats.data);
          }
          const acceptedResponse = await callApi(
            `/swipe/get_matches_by_status`,
            acceptedPayload,
            'POST',
          );
          if (acceptedResponse?.statusCode === 200) {
            // console.log('User matches received:', acceptedResponse.data);
            // const updatedMatches = acceptedResponse.data.filter(match => {
            //   return !allChats.some(
            //     chat =>
            //       chat.participants.includes(match.recieverID) &&
            //       chat.participants.includes(match.senderID),
            //   );
            // });
            // console.log(acceptedResponse.data.recieverID, acceptedResponse.data.senderID);
            // console.log('updatedMAtchs', updatedMatches);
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

  useEffect(() => {
    if (allChats.length > 0 && matches.length > 0) {
      const filteredMatches = matches.filter(match => {
        return !allChats.some(
          chat =>
            chat.participants.includes(match.recieverID) &&
            chat.participants.includes(match.senderID),
        );
      });
      setFilteredMatches(filteredMatches);
    }
  }, [allChats, matches]);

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
  const handleLongPress = (chatId: String) => {
    setSelectedChat(prev =>
      prev.includes(chatId)
        ? prev.filter(id => id !== chatId)
        : [...prev, chatId],
    );
    console.log('selecected chat', selectedChat);
  };
  const handleGroupCreation = () => {
    if (selectedChat.length > 0) {
      navigation.setOptions({
        onGroupCreated: (newGroup) => {
          setAllChats((prevChats) => [newGroup, ...prevChats]);
        }
      });

      navigation.navigate('GroupCreationPage', {
        selectedChat,
        userID: curUser._id,
      });
    } else {
      alert('Please select at least one profile to create a group.');
    }
  };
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
  console.log('selected', selectedChat);

  return (
    <View className="flex-1 pb-[100px]">
      <Navbar navigation={navigation} />
      {selectedChat.length == 0 && (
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
      )}

      {selectedChat.length > 0 && (
        <View className="flex flex-row items-center justify-end p-8 pb-4">
          <TouchableOpacity onPress={handleGroupCreation}>
            <Icon name="group" size={30} color="#000" />
          </TouchableOpacity>
        </View>
      )}

      <View className="p-4 pt-0 border-b border-gray-400">
        <View className="border border-gray-400 mx-auto w-[95%] flex flex-row items-center rounded-full p-0 px-3">
          <Icon2 name="search" color={'#3B3535'} size={20} />
          <TextInput
            placeholder="Search"
            placeholderTextColor="gray"
            className="text-black p-1 ml-3 justify-center w-full"
          />
        </View>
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

      <View className="flex-1 p-4">
        {chatsTab ? (
          // Display Matches
          <ScrollView>
            {filteredMatches.length > 0 &&
              filteredMatches.map((match: any, index: any) => (
                <MatchCard key={index} match={match} navigation={navigation} />
              ))}

            {allChats.length > 0 &&
              allChats.map((chat: any, index: any) => (
                <ChatCard
                  key={index}
                  onLongPress={() => handleLongPress(chat._id)}
                  chat={chat}
                  navigation={navigation}
                  isSelected={selectedChat.includes(chat._id)}
                  setSelectedChat={setSelectedChat}
                  isGroup={chat.isGroup}
                />
              ))}
          </ScrollView>
        ) : (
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
