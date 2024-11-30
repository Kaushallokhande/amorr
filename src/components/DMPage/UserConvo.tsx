// import {View, Text} from 'react-native';
// import React, {useState} from 'react';

// export default function UserConvo({convo}: any) {
//   const [curUser, setCurUser] = useState<any>('Ayush Awasthi');
//   return (
//     <View
//       className={`mb-3 rounded-xl ${
//         convo.sender === curUser
//           ? 'ml-auto bg-chatUser rounded-br-none'
//           : 'mr-auto bg-chatPartner rounded-bl-none'
//       }`}>
//       {convo.id === curUser ? (
//         <View
//           className={`flex flex-row justify-items-end  max-w-[80%] p-3 rounded-xl`}>
//           <Text className="text-black text-[16px]">{convo.text}</Text>
//         </View>
//       ) : (
//         <View className={`flex flex-row max-w-[80%] p-3 rounded-xl`}>
//           <Text className="text-black text-[16px]">{convo.text}</Text>
//         </View>
//       )}
//     </View>
//   );
// }
import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import moment from 'moment'; // Ensure moment.js is installed

export default function UserConvo({convo, isSelected, onSelect}: any) {
  // Assuming `curUser` is the current user's name or unique identifier
  const [curUser, setCurUser] = useState<string>('Ayush Awasthi');

  // Determine if the message is sent by the current user
  const isCurrentUser = convo.sender === curUser;

  return (
    <TouchableOpacity
      onLongPress={() => onSelect(convo)} // Trigger message selection on long press
      activeOpacity={0.7}>
      <View
        className={`mb-3 max-w-[80%] rounded-xl ${
          isCurrentUser
            ? 'ml-auto bg-chatUser rounded-br-none' // Style for current user
            : 'mr-auto bg-chatPartner rounded-bl-none' // Style for other user
        } ${
          isSelected ? 'border-2 border-blue-500' : '' // Highlight selected message
        }`}>
        {/* Replied Message Section */}
        {convo.replyStatus && (
          <View
            className={`p-2 mb-1 rounded-lg ${
              isCurrentUser ? 'bg-gray-200' : 'bg-gray-300'
            }`}>
            <Text className="text-gray-600 text-[14px]">
              <Text className="font-semibold">
                {convo.repliedMessage.sender}:{' '}
              </Text>
              {convo.replytext}
            </Text>
          </View>
        )}

        {/* Main Message Content */}
        <View className="p-3">
          <Text className="text-black text-[16px]">{convo.text}</Text>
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
