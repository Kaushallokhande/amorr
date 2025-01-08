import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState, useEffect} from 'react';
import moment from 'moment';
import callApi from '../../util/api';
// import {getCurUser} from '../../util/getUser';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getCurUser} from '../../util/getUser';

export default function UserConvo({
  convo,
  isSelected,
  onSelect,
  sessionId,
  requestTime,
}: any) {
<<<<<<< HEAD
  // console.log('convo', convo);
  
  // const useId = getCurUser.userId();
  const [curUser, setCurUser] = useState('');
=======
  const [curUser, setCurUser] = useState<string>('Ayush Awasthi');
  const isCurrentUser = convo.sender === curUser;
  const containerClass = isCurrentUser
    ? 'ml-auto bg-[#F5E0F7] rounded-br-none'
    : 'mr-auto bg-[#F5F5F5] rounded-bl-none';
>>>>>>> 723d74c708f0bf1232e9e55700c8bc46cb5148d0

  useEffect(() => {
    const getUser = async () => {
      const userr = await getCurUser();
      setCurUser(userr);
    };
    getUser();
  }, []);
  console.log(curUser)

  // सेंडर की पहचान के लिए चेक करें
  const isCurrentUser = convo.senderId === curUser?._id;

  // स्टाइलिंग क्लासेज को अपडेट करें
  const containerStyles = `mb-3 max-w-[80%] p-2 rounded-xl ${
    isCurrentUser
      ? 'ml-auto bg-chatUser rounded-tr-none' // सेंडर के लिए दाईं तरफ
      : 'mr-auto bg-chatPartner rounded-tl-none' // रिसीवर के लिए बाईं तरफ
  } ${isSelected ? 'border-2 border-blue-500' : ''}`;

  const messageTextStyles = `text-[16px] ${
    isCurrentUser ? 'text-white' : 'text-black'
  }`;

  const timeStyles = `text-[12px] mt-1 ${
    isCurrentUser ? 'text-gray-200 text-right' : 'text-gray-500 text-left'
  }`;

  const handleAccept = async (sessionId: string) => {
    try {
      const response = await callApi(
        `/session/${sessionId}`,
        {
          requestTime: requestTime,
        },
        'POST',
      );
      if (response?.statusCode === 200) {
        console.log('Session accepted successfully');
      } else {
        console.error('Error accepting session:', response.message);
      }
    } catch (error) {
      console.error('Error making API call:', error);
    }
  };

  const handleReject = async (sessionId: string) => {
    try {
      const response = await callApi(
        `/session/reject/${sessionId}`,
        {
          requestTime: requestTime,
        },
        'POST',
      );
      if (response?.statusCode === 200) {
        console.log('Session rejected successfully');
      } else {
        console.error('Error rejecting session:', response.message);
      }
    } catch (error) {
      console.error('Error making API call:', error);
    }
  };

  return (
    <TouchableOpacity onLongPress={() => onSelect(convo)} activeOpacity={0.7}>
      <View className={containerStyles}>
        {/* रिप्लाई व्यू */}
        {convo.msg_reply_status && (
          <View
            className={`p-2 rounded-lg ${
              isCurrentUser ? 'bg-opacity-30 bg-white' : 'bg-gray-200'
            }`}>
            <Text
              className={`text-[14px] ${
                isCurrentUser ? 'text-white' : 'text-gray-600'
              }`}>
              <Text className="font-semibold">{convo.msg_text}: </Text>
              {convo.msg_reply_text}
            </Text>
          </View>
        )}

        {/* मुख्य मैसेज */}
        <View className="p-2">
          <Text className={messageTextStyles}>{convo.msg_text}</Text>
        </View>

        {/* टाइमस्टैम्प */}
        <Text className={timeStyles}>
          {moment(convo.timestamp).format('h:mm A')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
