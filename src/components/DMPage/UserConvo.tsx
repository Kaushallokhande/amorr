import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import moment from 'moment';
import callApi from '../../util/api';

export default function UserConvo({
  convo,
  isSelected,
  onSelect,
  sessionId,
  requestTime,
}: any) {
  const [curUser, setCurUser] = useState<string>('Ayush Awasthi');
  const isCurrentUser = convo.sender === curUser;
  const containerClass = isCurrentUser
    ? 'ml-auto bg-chatUser rounded-br-none'
    : 'mr-auto bg-chatPartner rounded-bl-none';

  const replyClass = isCurrentUser ? ' bg-chatUser' : ' bg-gray-300';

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
      <View
        className={`mb-3 max-w-[80%] rounded-xl ${containerClass} ${
          isSelected ? 'border-2 border-blue-500' : ''
        }`}>
        {convo.msg_reply_status && (
          <View className={`p-2  rounded-lg ${replyClass}`}>
            <Text className="text-gray-600 text-[14px]">
              <Text className="font-semibold">{convo.msg_text}: </Text>
              {convo.msg_reply_text}
            </Text>
          </View>
        )}
        {convo.msg_task_status && (
          <View className="p-2 rounded-lg bg-blue-100">
            <Text className="text-gray-800 text-[14px]">
              sent you a request:
            </Text>
            <View className="flex-row mt-2">
              <TouchableOpacity
                className="px-4 py-2 bg-green-500 rounded-lg mr-2"
                onPress={() => handleAccept(sessionId)}>
                <Text className="text-white font-semibold">Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="px-4 py-2 bg-red-500 rounded-lg"
                onPress={() => handleReject(sessionId)}>
                <Text className="text-white font-semibold">Decline</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View className="p-3">
          <Text className="text-black text-[16px]">{convo.msg_text}</Text>
        </View>

        <Text
          className={`text-gray-500 text-[12px] px-3 pb-2 ${
            isCurrentUser ? 'text-right' : 'text-left'
          }`}>
          {moment(convo.timestamp).format('h:mm A')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
