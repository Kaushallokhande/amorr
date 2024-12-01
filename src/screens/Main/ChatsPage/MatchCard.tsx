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
          <Text className={`text-defaultText text-[18px] font-[500]}`}>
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

// import {View, Text, TouchableOpacity, Image} from 'react-native';
// import React, {useEffect, useState} from 'react';
// import callApi from '../../../util/api';
// import userIcon from '../../../../assets/userIcon.jpeg';
// import {useNavigation} from '@react-navigation/native';

// export default function MatchCard({index, match}: any) {
//   const navigation = useNavigation();
//   const [curProfile, setCurProfile] = useState<any>({});
//   const [existingChats, setExistingChats] = useState<any[]>([]); // Initialize as an empty array
//   const [newMatches, setNewMatches] = useState<any[]>([]); // Initialize as an empty array

//   useEffect(() => {
//     const fetchChatsAndMatches = async () => {
//       try {
//         // Fetch existing chats
//         const chatResponse = await callApi(
//           '/chat/AllChats',
//           {useId: userID},
//           'POST',
//         );
//         if (chatResponse?.statusCode === 200) {
//           setExistingChats(chatResponse.data); // Ensure the response is an array
//         } else {
//           console.error('Error fetching chats:', chatResponse.message);
//         }

//         // Fetch all matches
//         const matchResponse = await callApi('/match/getAll', {}, 'GET');
//         if (matchResponse?.statusCode === 200) {
//           // Filter new matches (exclude existing chat users)
//           const chatUserIds =
//             chatResponse.data?.map((chat: any) => chat.receiverProfileID) || [];
//           const filteredMatches = matchResponse.data.filter(
//             (m: any) => !chatUserIds.includes(m.senderID),
//           );
//           setNewMatches(filteredMatches); // Ensure the response is an array
//         } else {
//           console.error('Error fetching matches:', matchResponse.message);
//         }
//       } catch (error) {
//         console.error('Error fetching chats or matches:', error);
//       }
//     };

//     fetchChatsAndMatches();
//   }, []);

//   const getRelativeTime = (dateTimeString: string) => {
//     const date = new Date(dateTimeString);
//     const today = new Date();
//     const yesterday = new Date(today);
//     yesterday.setDate(yesterday.getDate() - 1);

//     if (date.toDateString() === today.toDateString()) {
//       return date.toLocaleTimeString('en-US', {
//         hour: '2-digit',
//         minute: '2-digit',
//       });
//     } else if (date.toDateString() === yesterday.toDateString()) {
//       return 'Yesterday';
//     } else {
//       return `${date.toLocaleString('default', {
//         month: '2-digit',
//       })}/${date.toLocaleString('default', {
//         day: '2-digit',
//       })}/${date.getFullYear()}`;
//     }
//   };

//   const handleChatPress = async (item: any, isExisting: boolean) => {
//     if (isExisting) {
//       // Navigate to existing chat
//       navigation.navigate('DirectMessagePage', {
//         chatId: item._id,
//         senderID: item.senderID,
//         receiverID: item.receiverID,
//         curProfile: item,
//       });
//     } else {
//       // Create a new chat
//       try {
//         const response = await callApi(
//           '/chat/oneOnone',
//           {receiverProfileID: item?.recieverID, userProfileID: item?.senderID},
//           'POST',
//         );
//         if (response?.statusCode === 200) {
//           // Move the new chat to existingChats
//           setExistingChats(prev => [
//             ...prev,
//             {...item, _id: response.data._id},
//           ]);
//           setNewMatches(prev => prev.filter(m => m.senderID !== item.senderID));

//           navigation.navigate('DirectMessagePage', {
//             chatId: response.data._id,
//             senderID: item.senderID,
//             receiverID: item.receiverID,
//             curProfile: item,
//           });
//         } else {
//           console.error('Error creating chat:', response.message);
//         }
//       } catch (error) {
//         console.error('Error creating chat:', error);
//       }
//     }
//   };

//   const renderMatch = (item: any, isExisting: boolean) => (
//     <TouchableOpacity
//       key={item.senderID}
//       onPress={() => handleChatPress(item, isExisting)}
//       className="p-4 flex flex-row items-center justify-between">
//       <View className="flex flex-row items-center gap-[10px]">
//         <Image
//           source={item?.profilePic || userIcon}
//           className="w-[60px] h-[60px] rounded-full object-cover border border-black"
//         />
//         <View>
//           <Text
//             className={`text-defaultText text-[18px] ${
//               isExisting ? 'font-[400]' : 'font-[600]'
//             }`}>
//             {item?.userName || 'No Name'}
//           </Text>
//         </View>
//       </View>
//       <View>
//         <Text className="text-defaultText font-[400]">
//           {getRelativeTime(item?.createdAt)}
//         </Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View>
//       {existingChats.map(chat => renderMatch(chat, true))}
//       {newMatches.map(match => renderMatch(match, false))}
//     </View>
//   );
// }
