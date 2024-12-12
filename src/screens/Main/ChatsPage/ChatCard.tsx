import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, {useEffect} from 'react';
import callApi from '../../../util/api';
import userIcon from '../../../../assets/userIcon.jpeg';

export default function ChatCard({
  index,
  navigation,
  onLongPress,
  isSelected,
  setSelectedChat,
  chat,
  isGroup,
}: any) {
  const [curProfile, setCurProfile] = React.useState<any>({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await callApi(
          '/profile/fetch/id',
          {profileID: chat?.participants[0]},
          'POST',
        );
        if (response?.statusCode === 200) {
          setCurProfile(response.data);
        }
      } catch (error) {
        console.error('Error making API request:', error, 'h');
      }
    };
    fetchProfile();
  }, [chat?.participants[0]]);
  console.log('this is', chat?.participants[1]);
  // console.log('This is profile id', currofile);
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
  const OpenChat = () => {
    navigation.navigate('DirectMessagePage', {
      chatId: chat._id,
      curProfile,
    });
  };
  return (
    <TouchableOpacity
      onPress={() =>
        isSelected
          ? setSelectedChat(prev => prev.filter(id => id !== chat._id))
          : OpenChat()
      }
      onLongPress={onLongPress}
      style={{
        backgroundColor: isSelected ? '#D3D3D3' : 'transparent',
        padding: 10,
        borderRadius: 10,
        marginVertical: 5,
      }}
      key={index}
      className="p-4 flex flex-row items-center justify-between">
      <View className="flex flex-row items-center gap-[10px]">
        <Image
          source={curProfile?.profilePic || userIcon}
          className="w-[60px] h-[60px] rounded-full object-cover border border-black"
        />
        <View>
          <Text className={'text-defaultText text-[18px] font-[500]}'}>
            {!isGroup ? curProfile.userName : chat.name || 'no name'}
          </Text>
          <Text className="text-defaultText">{chat.lastMessage}</Text>
          {/* <Text className="text-defaultText">{checkMsg(chat.msg)}</Text> */}
        </View>
      </View>
      <View>
        <Text className={'text-defaultText font-[600]'}>
          {getRelativeTime(chat?.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
