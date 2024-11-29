import {View, Text, Image, TextInput, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import msgIcon from '../../../assets/msgSend.png';
import callApi from '../../util/api';

export default function BottomInput({chatId, userID, messages, setMessages}) {
  const [SingleMessage, setSingleMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
 
  const sendMessage = async () => {
    try {
      const response = await callApi(
        `/message/${chatId}`,
        {userId: userID, content: SingleMessage},
        'POST',
      );
      if (response?.statusCode === 201) {
        console.log('message successfully sent');
      } else {
        console.log('error in sending message');
      }
      setMessages(prevMessages => [
        ...prevMessages,
        {id: userID, text: SingleMessage, date: Date.now()}, // Add new message
      ]);
      setSingleMessage("");
    } catch (error) {
      console.error('Error making API call:', error);
    }
  };
  return (
    <View className="absolute bottom-0 flex flex-row gap-3 p-4 pb-5 pt-0 w-full">
      <View className="px-4 bg-white rounded-3xl shadow w-[83%] flex flex-row items-center justify-between">
        <TouchableOpacity>
          <Icon
            name="attachment"
            color={'#000'}
            size={30}
            className="transform rotate-90"
            style={{transform: 'rotate(270deg)'}}
          />
        </TouchableOpacity>
        <TextInput
          value={SingleMessage}
          onChangeText={value => setSingleMessage(value)}
          placeholder="Message"
          placeholderTextColor="gray"
          className="ml-3 text-[15px] w-[77%]"
          style={{color: 'black'}}
        />
        <TouchableOpacity>
          <Icon2 name="gamepad" color={'#000'} size={28} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={sendMessage} className="flex flex-row items-center justify-center p-4 bg-white rounded-3xl shadow w-[15%]">
        <Image source={msgIcon} className="w-[25px] h-[25px]" />
      </TouchableOpacity>
    </View>
  );
}
