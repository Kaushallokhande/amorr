//removed pre existing comment on 12/3/2024
import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import moment from 'moment'; // Ensure moment.js is installed

export default function UserConvo({convo, isSelected, onSelect}: any) {
  // Assuming `curUser` is the current user's name or unique identifier
  const [curUser, setCurUser] = useState<string>('Ayush Awasthi');
  const isCurrentUser = convo.sender === curUser;
  const containerClass = isCurrentUser
    ? 'ml-auto bg-chatUser rounded-br-none'
    : 'mr-auto bg-chatPartner rounded-bl-none';

  const replyClass = isCurrentUser
    ? ' bg-chatUser'
    : ' bg-gray-300';

  return (
    <TouchableOpacity
      onLongPress={() => onSelect(convo)} // Trigger message selection on long press
      activeOpacity={0.7}>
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

        {/* Main Message Content */}
        <View className="p-3">
          <Text className="text-black text-[16px]">{convo.msg_text}</Text>
        </View>

        {/* Timestamp */}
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
