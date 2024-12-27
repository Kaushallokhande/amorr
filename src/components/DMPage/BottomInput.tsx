import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import msgIcon from '../../../assets/msgSend.png';
import callApi from '../../util/api';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize'; 
import SendIconComp from '../../AssetsComponents/General/SendIconComp';

export default function BottomInput({
  curProfile,
  isReply,
  setIsReply,
  chatId,
  userName,
  userID,
  messages,
  setMessages,
  socket,
  selectedMessage, // Add selectedMessage prop
  setSelectedMessage, // Add setSelectedMessage prop to clear selection after reply
}: any) {
  const [replyText, setReplyText] = useState('');
  const [SingleMessage, setSingleMessage] = useState('');
  
  const navigation = useNavigation();
  const goToGamePage = () => {
    navigation.navigate('GamePage', {chatId: chatId, curProfile: curProfile});
  };

  const sendMessage = async () => {
    const newMessage = {
      id: userID,
      sender: userName,
      chatId,
      text: SingleMessage,
      date: new Date().toISOString(),
    };

    // Optimistically update the messages list (UI update)
    setMessages(prevMessages => [newMessage, ...prevMessages]);

    try {
      // Emit message through socket
      socket.emit('sendMessage', newMessage);

      // Make API call to persist the message
      const response = await callApi(
        `/message/${chatId}`,
        { userId: userID, content: SingleMessage },
        'POST',
      );

      if (response?.statusCode === 201) {
        console.log('Message successfully sent');
      } else {
        console.error(
          'Error in sending message:',
          response?.message || 'Unknown error',
        );
      }

      // Clear the input after sending
      setSingleMessage('');
    } catch (error) {
      console.error('Error making API call:', error);
    }
  };

  const sendReply = async () => {
    // console.log(userID);
    // console.log(replyText);

    //   const newMessage = {
    //     id: userID,
    //     sender: userName,
    //     chatId,
    //     date: new Date().toISOString(),
    //   };
    //  // setMessages(prevMessages => [...prevMessages, newMessage]);
    setIsReply(!isReply);

    if (selectedMessage) {
      try {
        const response = await callApi(
          `/message/${chatId}/${selectedMessage.id}`,
          {
            userId: userID,
            content: replyText,
          },
          'POST',
        );
        () => setSelectedMessage(null);

        if (response?.statusCode === 201) {
          setMessages(prevMessages => [
            ...prevMessages,
            {
              ...response.data,
              timestamp: new Date().toISOString(),
            },
          ]);
          console.log("response", messages);
          console.log('Reply sent successfully');
        } else {
          console.error('Error sending reply:', response.message);
        }
      } catch (error) {
        console.error('Error sending reply:', error);
      }
    } else {
      console.error('No message selected to reply to');
    }
  };

  return (
    <View className="absolute bottom-0 left-0 right-0 flex-col">
    {/* Display reply input if a message is selected */}
    {selectedMessage && isReply && 
      <View className="bg-white px-[5vw] py-[1vh]">
        <View className="flex flex-row justify-between z-10 pb-1">
          <Text className="text-gray-500">Replying to:</Text>
          <TouchableOpacity onPress={() => setIsReply(!isReply)}>
            <Icon name="close" color="black" size={hp('3%')} />
          </TouchableOpacity>
        </View>
        <Text 
          style={{ fontSize: rf(1.7), color: 'black' }}
          className="bg-gray-300 p-[1vh] rounded-xl"
          >{selectedMessage.text || "No message selected !"}
        </Text>
      </View>
    }
    <View 
      style={{ height: hp('8%') }}
      className="flex-row px-4 py-2 w-full bg-white justify-center">
      
      <View 
          style={{ height: hp('6%') }}
          className="px-2 bg-white rounded-2xl shadow w-[85%] border border-gray-300 flex flex-row items-center justify-between">
        <TouchableOpacity>
          <Icon
            name="attachment"
            color={'#000'}
            size={hp('3%')}
            className="transform rotate-90"
            style={{ transform: 'rotate(270deg)' }}
          />
        </TouchableOpacity>

        
          <>
            <TextInput
              value={selectedMessage && isReply ? replyText : SingleMessage}
              onChangeText={ selectedMessage && isReply ? value => setReplyText(value) : setSingleMessage}
              placeholder={selectedMessage && isReply ? "Type your reply..." :"Message"}
              placeholderTextColor="gray"
              style={{ fontSize: rf(1.7), color: 'black' }}
              className="ml-3 w-[77%] "
            />
            <TouchableOpacity onPress={() => goToGamePage()}>
              <Icon2 name="gamepad" color={'#000'} size={hp('3%')} />
            </TouchableOpacity>
          </>
      </View>
        <TouchableOpacity
          onPress={isReply ? sendReply : sendMessage}
          style={{ height: hp('6%'), width: hp('6%'), }}
          className="flex flex-row items-center justify-center border border-gray-300 translate-x-2 rounded-2xl">
          <SendIconComp height={hp('3%')} width={hp('3%')} />
        </TouchableOpacity>
    </View>
    </View>
  );
}

//Removed comment from here
