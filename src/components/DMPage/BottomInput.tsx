import {View, Text, Image, TextInput, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import msgIcon from '../../../assets/msgSend.png';
import callApi from '../../util/api';
import {useNavigation} from '@react-navigation/native';

export default function BottomInput({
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
}) {
  const [replyText, setReplyText] = useState('');
  const [SingleMessage, setSingleMessage] = useState('');
  const navigation = useNavigation();
  const goToGamePage = () => {
    navigation.navigate('GamePage');
  };

  const sendMessage = async () => {
    const newMessage = {
      id: userID,
      sender: userName,
      chatId,
      text: SingleMessage,
      date: new Date().toISOString(),
      repliedMessage: selectedMessage 
        ? {
            id: selectedMessage.id,
            sender: selectedMessage.sender,
            text: selectedMessage.text,
          }
        : null,
    };

    // Optimistically update the messages list (UI update)
    setMessages(prevMessages => [newMessage, ...prevMessages]);

    try {
      // Emit message through socket
      socket.emit('sendMessage', newMessage);

      // Make API call to persist the message
      const response = await callApi(
        `/message/${chatId}`,
        {userId: userID, content: SingleMessage},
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

    const newMessage = {
      id: userID,
      sender: userName,
      chatId,
      date: new Date().toISOString(),
      repliedMessage: selectedMessage
        ? {
            id: selectedMessage.id,
            sender: selectedMessage.sender,
            text: selectedMessage.text,
          }
        : null,
    };
   // setMessages(prevMessages => [...prevMessages, newMessage]);
    setIsReply(!isReply);

    if (selectedMessage) {
      try {
        const response = await callApi(
          `/message/${chatId}/${selectedMessage.id}`, // Replace with your actual reply API endpoint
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
              id: response.data.id,
              replyStatus: response.data.msg_reply_status,
              sender: userID,
              replytext: response.data.msg_reply_text,
              mediaUrl: '',
              timestamp: new Date().toISOString(),
            },
          ]);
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
  console.log(selectedMessage);

  return (
    <View className="absolute bottom-0  flex flex-row gap-3 p-2 pr-4  m-1 pb-5 pt-0 w-[100%]">
      <View className="px-4 bg-white rounded-3xl shadow w-[90%]  -translate-x-4 flex flex-row items-center justify-between">
        <TouchableOpacity>
          <Icon
            name="attachment"
            color={'#000'}
            size={30}
            className="transform rotate-90"
            style={{transform: 'rotate(270deg)'}}
          />
        </TouchableOpacity>

        {/* Display reply input if a message is selected */}
        {selectedMessage && isReply ? (
          <View className="">
            <View className="flex flex-row justify-between">
              <Text className="text-gray-500">Replying to:</Text>
              <TouchableOpacity onPress={() => setIsReply(!isReply)}>
                <Icon name="close" color="black" size={20} />
              </TouchableOpacity>
            </View>
            <Text className="text-black">"{selectedMessage.text}"</Text>
            <TextInput
              value={replyText}
              onChangeText={value => setReplyText(value)}
              placeholder="Type your reply..."
              placeholderTextColor="gray"
              className="ml-3 text-[15px] w-[77%]"
              style={{color: 'black'}}
            />
          </View>
        ) : (
          <>
            <TextInput
              value={SingleMessage}
              onChangeText={setSingleMessage}
              placeholder="Message"
              placeholderTextColor="gray"
              className="ml-3 text-[15px] w-[77%]"
              style={{color: 'black'}}
            />
            <TouchableOpacity onPress={() => goToGamePage()}>
              <Icon2 name="gamepad" color={'#000'} size={28} />
            </TouchableOpacity>
          </>
        )}
        <TouchableOpacity
          onPress={isReply ? sendReply : sendMessage}
          className="flex flex-row items-center justify-center translate-x-2 p-4 bg-white rounded-3xl shadow w-[15%]">
          <Image source={msgIcon} className="w-[25px] h-[20px]" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
// import React, { useState } from 'react';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
// import msgIcon from '../../../assets/msgSend.png';
// import callApi from '../../util/api';
// import { useNavigation } from '@react-navigation/native';

// export default function BottomInput({
//   chatId,
//   userName,
//   userID,
//   messages,
//   setMessages,
//   socket,
//   selectedMessage,
//   setSelectedMessage,
// }) {
//   const [replyText, setReplyText] = useState('');
//   const [SingleMessage, setSingleMessage] = useState('');
//   const navigation = useNavigation();
//   const goToGamePage = () => {
//     navigation.navigate('GamePage');
//   };

//   const sendMessage = async () => {
//     const newMessage = {
//       id: userID,
//       sender: userName,
//       chatId,
//       text: SingleMessage,
//       date: new Date().toISOString(),
//     };

//     // Optimistically update the messages list (UI update)
//     setMessages(prevMessages => [...prevMessages, newMessage]);

//     try {
//       // Emit message through socket
//       socket.emit('sendMessage', newMessage);

//       // Make API call to persist the message
//       const response = await callApi(
//         `/message/${chatId}`,
//         { userId: userID, content: SingleMessage },
//         'POST'
//       );

//       if (response?.statusCode === 201) {
//         console.log('Message successfully sent');
//       } else {
//         console.error(
//           'Error in sending message:',
//           response?.message || 'Unknown error'
//         );
//       }

//       // Clear the input after sending
//       setSingleMessage('');
//     } catch (error) {
//       console.error('Error making API call:', error);
//     }
//   };

//   const sendReply = async () => {
//     if (selectedMessage) {
//       try {
//         const response = await callApi(
//           `/message/${chatId}/${selectedMessage.id}`, // Replace with your actual reply API endpoint
//           {
//             userId: userID,
//             content: replyText,
//           },
//           'POST'
//         );
//         ()=>(setSelectedMessage(null)); // Clear selected message after reply

//         if (response?.statusCode === 201) {
//           setMessages(prevMessages => [
//             ...prevMessages,
//             {
//               id: response.data.id,
//               sender: userID,
//               text: replyText,
//               mediaUrl: '',
//               timestamp: new Date().toISOString(),
//             },
//           ]);
//           console.log('Reply sent successfully');
//         } else {
//           console.error('Error sending reply:', response.message);
//         }
//       } catch (error) {
//         console.error('Error sending reply:', error);
//       }
//     } else {
//       console.error('No message selected to reply to');
//     }
//   };

//   return (
//     <View className="absolute bottom-0 flex flex-row gap-3 p-4 pb-5 pt-0 w-full bg-white">
//       <View className="px-4 bg-white rounded-3xl shadow w-[85%] flex flex-row items-center justify-between">
//         <TouchableOpacity>
//           <Icon
//             name="attachment"
//             color={'#5D5D5D'}
//             size={28}
//             className="transform rotate-90"
//           />
//         </TouchableOpacity>

//         {/* Display reply input if a message is selected */}
//         {selectedMessage ? (
//           <View className="w-full">
//             <Text className="text-gray-500">Replying to:</Text>
//             <Text className="text-black font-semibold">{`"${selectedMessage.text}"`}</Text>
//             <TextInput
//               value={replyText}
//               onChangeText={setReplyText}
//               placeholder="Type your reply..."
//               placeholderTextColor="gray"
//               className="mt-2 p-3 rounded-2xl text-[16px] w-[80%] bg-[#F2F2F2]"
//               style={{ color: 'black' }}
//             />
//             <TouchableOpacity
//               onPress={sendReply}
//               className="flex flex-row items-center justify-center p-4 bg-blue-600 rounded-full shadow w-[15%] ml-auto"
//             >
//               <Image source={msgIcon} className="w-[25px] h-[25px]" />
//             </TouchableOpacity>
//           </View>
//         ) : (
//           <>
//             <TextInput
//               value={SingleMessage}
//               onChangeText={setSingleMessage}
//               placeholder="Type a message"
//               placeholderTextColor="gray"
//               className="p-3 text-[16px] w-[80%] rounded-2xl bg-[#F2F2F2]"
//               style={{ color: 'black' }}
//             />
//             <TouchableOpacity onPress={() => goToGamePage()}>
//               <Icon2 name="gamepad" color={'#5D5D5D'} size={28} />
//             </TouchableOpacity>
//             <TouchableOpacity
//               onPress={sendMessage}
//               className="flex flex-row items-center justify-center p-4 bg-blue-600 rounded-full shadow w-[15%]"
//             >
//               <Image source={msgIcon} className="w-[25px] h-[25px]" />
//             </TouchableOpacity>
//           </>
//         )}
//       </View>
//     </View>
//   );
// }
