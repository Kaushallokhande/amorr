import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, {useEffect} from 'react';
import callApi from '../../../util/api';
import userIcon from '../../../../assets/userIcon.jpeg';
import {useNavigation} from '@react-navigation/native';

export default function MatchCard({index, match}: any) {
  const navigation = useNavigation();
  const [curProfile, setCurProfile] = React.useState<any>({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await callApi(
          '/profile/fetch/id',
          {profileID: match?.senderID},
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
  }, [match?.senderID]);
  console.log('this is', match?.recieverID);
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
  const createChat = async () => {
    try {
      console.log('raunki', match?.recieverID, match?.senderID);
      const response = await callApi(
        '/chat/oneOnone',
        {receiverProfileID: match?.recieverID, userProfileID: match?.senderID},
        'POST',
      );
      if (response?.statusCode === 200) {
        navigation.navigate('DirectMessagePage', {
          chatId: response.data._id,
          senderID: match.senderID,
          recieverID: match.recieverID,
          curProfile,
        });
      } else {
        console.error('Error creating or retrieving chat:', response.message);
      }
    } catch (error) {
      console.error('Error calling create-or-get chat API:', error);
    }
  };
  return (
    <TouchableOpacity
      onPress={createChat}
      key={index}
      className="p-4 flex flex-row items-center justify-between">
      <View className="flex flex-row items-center gap-[10px]">
        <Image
          source={curProfile?.profilePic || userIcon}
          className="w-[60px] h-[60px] rounded-full object-cover border border-black"
        />
        <View>
          <Text className={`text-defaultText font-bold text-[18px] }`}>
            {curProfile?.userName || 'no name'}
          </Text>
          {/* <Text className="text-defaultText">{checkMsg(match.msg)}</Text> */}
        </View>
      </View>
      <View>
        <Text className={'text-defaultText font-[600]'}>
          {getRelativeTime(match?.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
