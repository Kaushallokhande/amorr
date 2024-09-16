// import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
// import React from 'react';
// import LoginImage from '../../../../assets/LoginImage.png';


// export default function LoginForm() {
//   return (
//     <View>
//       <View className="flex-1 h-[50%] bg-[#994ECC] " style={{ borderBottomRightRadius: 60, borderBottomLeftRadius: 70, borderBottomEndRadius: 50 }} >
//         <View className="mt-10 ml-5 w-[45%]">
//           <Text className="text-white text-3xl font-bold mb-2">
//             Login to a lovely life.
//           </Text>

//           <Text className="text-white">
//             Enter your Credentials To Get Started
//           </Text>
//         </View>

//         <View className="h-32 pl-12 mb-8 w-32 border">
//           <Image classname="w-[50%]" source={LoginImage} />
//         </View>

//       </View>
//       <View className=''>
//         <TextInput
//           placeholder="Enter Your Mobile Number"
//           className="bg-gray-200 text-black mt-16 ml-8 justify-center px-4 py-3 rounded-lg mb-4 w-[80%]"
//           keyboardType="phone-pad"
//         />
//         <TouchableOpacity className="bg-[#994ECC] px-4 py-3 rounded-lg ml-8 w-[80%]">
//           <Text className="text-white font-bold text-2xl text-center">Login</Text>
//         </TouchableOpacity>
//         <View className="flex-row mt-5 justify-center">
//           <Text className="text-black ">Don't have an account?</Text>
//           <TouchableOpacity>
//             <Text className="text-b-300 text-blue-300 font-bold ml-2">Signup</Text>
//           </TouchableOpacity>
//         </View>
//         <View className="mt-28 ">
//           <Text className="p-5 text-sm">By Continue To Login , You Accept Our Company's Term & Conditions And Privacy Policies</Text>
//         </View>
//       </View>
//     </View>
//   );
// }


import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import LoginImage from '../../../../assets/LoginImage.png';

export default function LoginForm() {
  return (
    <View className="flex-1">
      <View className="w-full h-auto" style={{ borderBottomRightRadius: 60, borderBottomLeftRadius: 70, borderBottomEndRadius: 50 }} >
        <View className="w-[100vw] h-auto">
          <Image className="w-full h-[500px]" source={LoginImage} />
        </View>
    
    </View>
    <View className=''>
      <TextInput
        placeholder="Enter Your Mobile Number"
        className="bg-gray-200 text-black mt-16 ml-8 justify-center px-4 py-3 rounded-lg mb-4 w-[80%]"
        keyboardType="phone-pad"
      />
      <TouchableOpacity className="bg-[#994ECC] px-4 py-3 rounded-lg ml-8 w-[80%]">
        <Text className="text-white font-bold text-2xl text-center">Login</Text>
      </TouchableOpacity>
      <View className="flex-row mt-5 justify-center">
        <Text className="text-black ">Don't have an account?</Text>
        <TouchableOpacity>
          <Text className="text-b-300 text-blue-300 font-bold ml-2">Signup</Text>
        </TouchableOpacity>
        </View>
      </View>
        <View className="w-[90%] mx-auto">
          <Text className="text-center text-[12px] p-5 text-gray-400">By Continue To Login , You Accept Our Company's Term & Conditions And Privacy Policies</Text>
        </View>
    </View>
  );
}
