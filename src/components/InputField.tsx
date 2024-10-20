// import { View, TextInput } from 'react-native';
// import React from 'react';

// export default function InputField({ pl, handleChange }: any) {

//     return (
//         <View className="w-full">
//             <TextInput
//                 placeholder={pl}
//                 placeholderTextColor="gray"
//                 className="bg-gray-200 mx-auto text-black mb-2 justify-center px-4 py-3 rounded-lg w-full"
//                 keyboardType="phone-pad"
//                 onChangeText={handleChange}
//             />
//         </View>
//     );
// }

// import React, {useState, useEffect} from 'react';
// import {View, TextInput, Text, Animated, StyleSheet} from 'react-native';

// export default function InputField({pl}: any) {
//   const [isFocused, setIsFocused] = useState(false);
//   const [text, setText] = useState('');
//   const animatedPlaceholder = new Animated.Value(text ? 1 : 0); // If there’s text, start with placeholder up

//   useEffect(() => {
//     Animated.timing(animatedPlaceholder, {
//       toValue: isFocused || text ? 1 : 0,
//       duration: 200,
//       useNativeDriver: false,
//     }).start();
//   }, [isFocused, text]);

//   const placeholderStyle = {
//     top: animatedPlaceholder.interpolate({
//       inputRange: [0, 1],
//       outputRange: [14, -8], // Adjust this range for floating effect
//     }),
//     fontSize: animatedPlaceholder.interpolate({
//       inputRange: [0, 1],
//       outputRange: [16, 12], // Adjust this range for font size change
//     }),
//     color: animatedPlaceholder.interpolate({
//       inputRange: [0, 1],
//       outputRange: ['gray', 'gray'], // Change color on focus
//     }),
//   };

//   return (
//     <View className="w-full">
//       <View className="relative">
//         {/* Animated Floating Placeholder */}
//         <Animated.Text
//           style={[placeholderStyle, styles.placeholder]}
//           className={`absolute  text-defaultText rounded-full ${
//             isFocused ? 'bg-white px-2 left-2' : 'left-4'
//           }`}>
//           {pl}
//         </Animated.Text>

//         <TextInput
//           value={text}
//           onChangeText={value => setText(value)}
//           onFocus={() => setIsFocused(true)}
//           onBlur={() => setIsFocused(false)}
//           className={`${
//             isFocused ? 'bg-white border' : 'bg-gray-200'
//           } text-black mb-2 px-4 py-3 rounded-lg w-full`}
//           // style={{ paddingTop: 20, paddingBottom: 6 }} // Extra padding for placeholder space
//         />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   placeholder: {
//     zIndex: 1,
//   },
// });

import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, Animated, StyleSheet } from 'react-native';

const InputField = ({ pl, value, handleChange, secureTextEntry = false }) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedPlaceholder = new Animated.Value(value ? 1 : 0); // If there’s text, start with placeholder up

  useEffect(() => {
    Animated.timing(animatedPlaceholder, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const placeholderStyle = {
    top: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [14, -8], // Adjust this range for floating effect
    }),
    fontSize: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12], // Adjust this range for font size change
    }),
    color: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: ['gray', 'gray'], // Change color on focus
    }),
  };

  return (
    <View className="w-full">
      <View className="relative">
        {/* Animated Floating Placeholder */}
        <Animated.Text
          style={[placeholderStyle, styles.placeholder]}
          className={`absolute  text-defaultText rounded-full ${isFocused ? 'bg-white px-2 left-2' : 'left-4'
            }`}
        >
          {pl}
        </Animated.Text>

        <TextInput
          value={value}
          onChangeText={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={secureTextEntry}
          className={`${isFocused ? 'bg-white border' : 'bg-gray-200'
            } text-black mb-2 px-4 py-3 rounded-lg w-full`}
        // style={{ paddingTop: 20, paddingBottom: 6 }} // Extra padding for placeholder space
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  placeholder: {
    zIndex: 1,
  },
});

export default InputField;


/* COMMENTS BY AYUSH */
// MX is not auto in login form
// TnC lines should be at the bottom of the page
// give text color always to "text-defaultText"
