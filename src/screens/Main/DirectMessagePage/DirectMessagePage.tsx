// import {View, Text, Image, TouchableOpacity} from 'react-native';
// import AyushImage from '../../../../assets/AyushProfile.png';
// import userIcon from '../../../../assets/userIcon.jpeg';
// import React, {useState} from 'react';
// import {ScrollView} from 'react-native-gesture-handler';
// import UserConvo from '../../../components/DMPage/UserConvo';
// import BottomInput from '../../../components/DMPage/BottomInput';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// export default function DirectMessagePage({route,navigation}: any) {
//   const [partner, setPartner] = useState({
//     name: 'Ananya Pandey',
//     image: AyushImage,
//   });

//   const [curUser, setCurUser] = useState({
//     name: 'Ayush Awasthi',
//     image: AyushImage,
//   });

//   const [messages, setMessages] = useState([
//     {
//       sender: 'Ayush Awasthi',
//       message: 'Hi, I am looking for a partner',
//       reciever: 'Ayush Awasthi1',
//     },
//     {
//       sender: 'Ananya Pandey',
//       message: 'Oh hi, the same I percieve!',
//       reciever: 'Ayush Awasthi',
//     },
//     {
//       sender: 'Ananya Pandey',
//       message: 'Where are you from?',
//       reciever: 'Ayush Awasthi',
//     },
//   ]);

//   return (
//     <View>
//       <View className="flex h-full">
//         <View className="flex flex-row items-center p-4 gap-3 bg-white shadow-lg">
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Text className="text-defaultText text-[25px]">
//               <Icon name="chevron-left" color={'#000'} size={45} />
//             </Text>
//           </TouchableOpacity>
//           <Image
//             className="h-[50px] w-[50px] rounded-full object-contain"
//             source={curUser.image ? curUser.image : userIcon}
//           />
//           <Text className="text-black text-[20px] font-[500]">
//             {partner?.name}
//           </Text>
//         </View>
//         <ScrollView className="p-6 min-h-[85%]">
//           {messages.map((message: any, index: any) => (
//             <UserConvo key={index} convo={message} />
//           ))}
//         </ScrollView>
//         <BottomInput />
//       </View>
//     </View>
//   );
// }
import {View, Alert, Image, TouchableOpacity, Text} from 'react-native';

import React, {useState, useEffect} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import UserConvo from '../../../components/DMPage/UserConvo';
import BottomInput from '../../../components/DMPage/BottomInput';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import callApi from '../../../util/api'; // Assuming you have a utility for API calls
import userIcon from '../../../../assets/userIcon.jpeg';
import socket from '../../../util/socket.io';

export default function DirectMessagePage({route, navigation}: any) {
  const {chatId, senderID, recieverID, curProfile} = route.params;
  const {userID, userName} = curProfile;
  console.log('user idis', userID);
  interface Message {
    id: string;
    sender: string;
    text: string;
    mediaUrl: string;
    timestamp: string;
    repliedMessage: {
      id: string;
      sender: string;
      text: string;
    };
  }
  const [partner, setPartner] = useState({
    name: curProfile?.userName || 'Unknown User',
    image: curProfile?.profilePic || userIcon,
  });

  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isReply, setIsReply] = useState(false);

  const scrollViewRef = React.useRef<ScrollView>(null);
  //  console.log(userID);
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await callApi(
          `/message/chatmessage/chats/${chatId}`,
          {userId: userID},
          'POST',
        );
        console.log('12');
        if (response?.statusCode === 200) {
          setMessages(response.data);
          console.log('message send');
        } else {
          console.error('Error fetching messages:', response.message);
        }
      } catch (error) {
        console.error('Error making API call:', error);
      }
    };
    fetchMessages();
  }, [chatId, userID]);

  useEffect(() => {
    socket.connect();
    socket.emit('join', {userID, chatId});
    socket.on('message', message => {
      setMessages(prevMessages => [...prevMessages, message]);
    });
    return () => {
      socket.off('message');
      socket.disconnect();
    };
  }, [chatId, userID]);

  const scrollToBottom = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({animated: true});
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSelectMessage = message => {
    setSelectedMessage(message);
    console.log(selectedMessage);
  };
  const clearSelectedMessage = () => {
    setSelectedMessage(null);
  };

  const deleteMessage = async () => {
    if (!selectedMessage) return;

    Alert.alert(
      'Delete Message',
      'Are you sure you want to delete this message?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await callApi(
                `/message/${chatId}/${selectedMessage.id}`,
                {userId: userID},
                'DELETE',
              );
              if (response?.statusCode === 200) {
                setMessages(prevMessages =>
                  prevMessages.filter(msg => msg.id !== selectedMessage.id),
                );
                console.log('message deleted successfully');
                setSelectedMessage(null);
              } else {
                console.error('Error deleting message:', response.message);
              }
            } catch (error) {
              console.error('Error making API call:', error);
            }
          },
        },
      ],
    );
  };

  return (
    <View>
      <View className="flex h-full">
        {!selectedMessage ? (
          <View className="flex flex-row items-center p-4 gap-3 bg-white shadow-lg">
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text className="text-defaultText text-[25px]">
                <Icon name="chevron-left" color={'#000'} size={45} />
              </Text>
            </TouchableOpacity>
            <Image
              className="h-[50px] w-[50px] rounded-full object-contain"
              source={partner.image}
            />
            <Text className="text-black text-[20px] font-[500]">
              {partner?.name}
            </Text>
          </View>
        ) : (
          <View className="flex flex-row justify-between items-center p-4 gap-3 bg-white shadow-lg">
            <TouchableOpacity
              onPress={() => {
                setSelectedMessage(null);
                setIsReply(!isReply);
              }}>
              <Icon name={`chevron-left`} color="black" size={40} />
            </TouchableOpacity>
            <View className="flex flex-row gap-4 mr-4 justify-around">
              <TouchableOpacity onPress={() => setIsReply(!isReply)}>
                <Icon name="reply" color="black" size={30} />
              </TouchableOpacity>
              <TouchableOpacity>
                <Icon name="star" color="black" size={30} />
              </TouchableOpacity>
              <TouchableOpacity onPress={deleteMessage}>
                <Icon name="delete" size={30} color="black" />
              </TouchableOpacity>
              <TouchableOpacity>
                <Icon name="share" color="black" size={30} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Messages */}
        <View className="flex-1">
          <ScrollView
            ref={scrollViewRef}
            onContentSizeChange={() => scrollToBottom()}
            className="p-6 min-h-[85%]">
            {messages.length > 0 ? (
              [...messages].reverse().map((message: any, index: number) => (
                <TouchableOpacity
                  key={index}
                  onLongPress={() => handleSelectMessage(message)} // Select message on long press
                  onPress={() => clearSelectedMessage()}>
                  <UserConvo
                    onSelect={handleSelectMessage}
                    convo={message}
                    isSelected={selectedMessage?.id === message.id} // Highlight selected message
                  />
                </TouchableOpacity>
              ))
            ) : (
              <Text className="text-center text-gray-500">
                No messages yet.
              </Text>
            )}
          </ScrollView>
        </View>

        {/* Input Field */}
        <BottomInput
          chatId={chatId}
          userID={userID}
          messages={messages}
          isReply={isReply}
          setIsReply={setIsReply}
          selectedMessage={selectedMessage}
          setMessages={setMessages}
          socket={socket}
          userName={userName}
        />
      </View>
    </View>
  );
}
