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
import {View, Text, Image, TouchableOpacity} from 'react-native';
import React, {useState, useEffect} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import UserConvo from '../../../components/DMPage/UserConvo';
import BottomInput from '../../../components/DMPage/BottomInput';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import callApi from '../../../util/api'; // Assuming you have a utility for API calls
import userIcon from '../../../../assets/userIcon.jpeg';

export default function DirectMessagePage({route, navigation}: any) {
  const {chatId, senderID, recieverID, curProfile} = route.params;
  const {userID} = curProfile;
  console.log("user idis",userID);
  interface Message {
    id: string;
    sender: string;
    text: string;
    mediaUrl: string;
    timestamp: string; // or Date type if you prefer to use Date objects
  }
  const [partner, setPartner] = useState({
    name: curProfile?.userName || 'Unknown User',
    image: curProfile?.profilePic || userIcon,
  });

  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await callApi(
          `/chatmessage/${chatId}`,
          {userId: userID},
          'POST',
        );
        if (response?.statusCode === 200) {
          setMessages(response.data);
        } else {
          console.error('Error fetching messages:', response.message);
        }
      } catch (error) {
        console.error('Error making API call:', error);
      }
    };
    fetchMessages();
  }, [chatId, userID]);
  console.log(messages);7edc 
  console.log(
    'chatid',
    chatId,
    'receiverId',
    recieverID,
    'senderID',
    senderID,
    'currProfile',
    curProfile,
  );
  return (
    <View>
      <View className="flex h-full">
        {/* Header */}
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

        {/* Messages */}
       
        <ScrollView className="p-6 min-h-[85%]">
          {messages.length > 0 ? (
            messages.map((message: any, index: number) => (
              <UserConvo key={index} convo={message} />
            ))
          ) : (
            <Text className="text-center text-gray-500">No messages yet.</Text>
          )}
        </ScrollView>

        {/* Input Field */}
        <BottomInput
          chatId={chatId}
          userID={userID}
          messages={messages}
          setMessages={setMessages}
        />
      </View>
    </View>
  );
}
