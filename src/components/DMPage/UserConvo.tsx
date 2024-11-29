import {View, Text} from 'react-native';
import React, {useState} from 'react';

export default function UserConvo({convo}: any) {
  const [curUser, setCurUser] = useState<any>('Ayush Awasthi');
  return (
    <View
      className={`mb-3 rounded-xl ${
        convo.sender === curUser
          ? 'ml-auto bg-chatUser rounded-br-none'
          : 'mr-auto bg-chatPartner rounded-bl-none'
      }`}>
      {convo.id === curUser ? (
        <View
          className={`flex flex-row justify-items-end  max-w-[80%] p-3 rounded-xl`}>
          <Text className="text-black text-[16px]">{convo.text}</Text>
        </View>
      ) : (
        <View className={`flex flex-row max-w-[80%] p-3 rounded-xl`}>
          <Text className="text-black text-[16px]">{convo.text}</Text>
        </View>
      )}
    </View>
  );
}
