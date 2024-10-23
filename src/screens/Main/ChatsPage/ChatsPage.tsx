import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Octicons';
import amorrCoin from '../../../../assets/amorrCoin.png';
import addStory from '../../../../assets/addStory.png';
import { ScrollView } from 'react-native';
import Navbar from '../../../components/Navbar';
import { getCurUser } from '../../../util/getUser';
import { set } from 'date-fns';

export default function ChatsPage({ navigation }: any) {
  const [curUser, setCurUser] = useState<any>('Ayush Awasthi');
  const [curCoins, setCurCoins] = useState<any>(208);
  const [chatsTab, setChatsTab] = useState<any>(true);
  const [requests, setRequests] = useState<any>([
    {
      name: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      createdAt: "2024-10-18T00:01:00+05:30"
    },
    {
      name: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      createdAt: "2024-10-18T00:01:00+05:30"
    },
    {
      name: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      createdAt: "2024-10-06T00:01:00+05:30"
    },
  ]);

  const [matches, setMatches] = useState<any>([
    {
      name: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      msg: [
        {
          sender: 'Ananya Pandey',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-13T00:00:00+05:30',
        },
      ],
    },
    {
      name: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      msg: [
        {
          sender: 'Ayush Awasthi',
          message: "Oh, that's so sweet of you!",
          reciever: 'Ishita Mehrotra',
          read: true,
          time: '2024-10-13T14:05:00+05:30',
        },
      ],
    },
    {
      name: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      msg: [
        {
          sender: 'Nandini Singh',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-12T00:00:00+05:30',
        },
        {
          sender: 'Nandini Singh',
          message: "I'm from Lucknow",
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-12T00:00:00+05:30',
        },
      ],
    },
    {
      name: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      msg: [
        {
          sender: 'Kanishtha Mishra',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-08T00:01:00+05:30',
        },
      ],
    },
    {
      name: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      msg: [
        {
          sender: 'Ananya Pandey',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-13T00:00:00+05:30',
        },
      ],
    },
    {
      name: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      msg: [
        {
          sender: 'Ayush Awasthi',
          message: "Oh, that's so sweet of you!",
          reciever: 'Ishita Mehrotra',
          read: true,
          time: '2024-10-13T14:05:00+05:30',
        },
      ],
    },
    {
      name: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      msg: [
        {
          sender: 'Nandini Singh',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-12T00:00:00+05:30',
        },
        {
          sender: 'Nandini Singh',
          message: "I'm from Lucknow",
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-12T00:00:00+05:30',
        },
      ],
    },
    {
      name: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      msg: [
        {
          sender: 'Kanishtha Mishra',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-08T00:01:00+05:30',
        },
      ],
    },
    {
      name: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      msg: [
        {
          sender: 'Ananya Pandey',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-13T00:00:00+05:30',
        },
      ],
    },
    {
      name: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      msg: [
        {
          sender: 'Ayush Awasthi',
          message: "Oh, that's so sweet of you!",
          reciever: 'Ishita Mehrotra',
          read: true,
          time: '2024-10-13T14:05:00+05:30',
        },
      ],
    },
    {
      name: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      msg: [
        {
          sender: 'Nandini Singh',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-12T00:00:00+05:30',
        },
        {
          sender: 'Nandini Singh',
          message: "I'm from Lucknow",
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-12T00:00:00+05:30',
        },
      ],
    },
    {
      name: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      msg: [
        {
          sender: 'Kanishtha Mishra',
          message: 'Where are you from?',
          reciever: 'Ayush Awasthi',
          read: false,
          time: '2024-10-08T00:01:00+05:30',
        },
      ],
    },
  ]);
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

  useEffect(() => {
    const getCurrentUser = () => {
      setCurUser(getCurUser());
    }
    getCurrentUser();
  }, []);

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
    if (msg.length > 1) {
      return (
        <Text className="text-defaultText flex flex-row items-center">
          <Icon2 name="dot-fill" color={'#651BC7'} size={12} /> {msg.length} new
          messages
        </Text>
      );
    } else {
      if (msg[0].sender === curUser) {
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
      <Navbar navigation={navigation}/>
      <View className="flex flex-row items-center justify-between p-8 pb-4">
        <Text className="text-defaultText text-[22px] font-[500]">
          {curUser}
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
        <View className="">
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
                  {/* <Text className="text-defaultText">{user.userName}</Text> */}
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
        <View className="border-2 border-blueText w-[75%] h-[45px] rounded-2xl mx-auto my-4 flex flex-row items-center">
          <View
            className={`absolute h-full w-full flex ${chatsTab ? 'flex-row' : 'flex-row-reverse'
              }`}>
            <View className="h-full w-1/2 bg-blueText rounded-xl"></View>
          </View>
          <TouchableOpacity
            className="w-1/2 h-full flex items-center justify-center"
            onPress={() => setChatsTab(true)}>
            <Text
              className={`${!chatsTab ? 'text-defaultText' : 'text-white'
                } text-[16px]`}>
              Chats
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="w-1/2 h-full flex items-center justify-center"
            onPress={() => setChatsTab(false)}>
            <Text
              className={`${chatsTab ? 'text-defaultText' : 'text-white'
                } text-[16px]`}>
              Matches
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {chatsTab ? <ScrollView className="p-4 pt-0">
        {matches.map((match: any, index: any) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('DirectMessagePage')}
            key={index}
            className="p-4 flex flex-row items-center justify-between">
            <View className="flex flex-row items-center gap-[10px]">
              <Image
                source={{ uri: match.image }}
                className="w-[60px] h-[60px] rounded-full"
              />
              <View>
                <Text className="text-defaultText text-[18px] font-[500]">
                  {match.name}
                </Text>
                <Text className="text-defaultText">{checkMsg(match.msg)}</Text>
              </View>
            </View>
            <View>
              <Text
                className={`text-defaultText ${match.msg[0].read ? 'font-[400]' : 'font-[600]'
                  }`}>
                {getRelativeTime(match.msg[0].time)}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView> :
        <ScrollView className="p-4 pt-0">
          {requests.map((match: any, index: any) => (
            <TouchableOpacity
              onPress={() => {/* we will navigate from here to the profile of the user*/ }}
              key={index}
              className="p-4 flex flex-row items-center justify-between">
              <View className="flex flex-row items-center gap-[10px]">
                <Image
                  source={{ uri: match.image }}
                  className="w-[60px] h-[60px] rounded-full"
                />
                <View>
                  <Text className="text-defaultText text-[18px] font-[500]">
                    {match.name}
                  </Text>
                  {/* <Text className="text-defaultText">{checkMsg(match.msg)}</Text> */}
                </View>
              </View>
              <View>
                <Text
                  className={`text-defaultText font-[600]`}>
                  {getRelativeTime(match.createdAt)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>}
    </View>
  );
}
