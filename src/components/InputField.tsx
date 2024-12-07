

import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, Animated, StyleSheet } from 'react-native';

const InputField = ({ pl, value, handleChange, secureTextEntry = false }: any) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedPlaceholder = new Animated.Value(value ? 1 : 0);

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
      outputRange: [14, -8],
    }),
    fontSize: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: animatedPlaceholder.interpolate({
      inputRange: [0, 1],
      outputRange: ['gray', 'gray'],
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

