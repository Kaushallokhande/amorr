import React from 'react';
import {SafeAreaView, TextInput} from 'react-native';

export default function TextArea({text, setText}: any) {
  return (
    <SafeAreaView className="m-3">
      <TextInput
        className="rounded-lg border border-violet-600 text-defaultText px-4"
        onChangeText={value => setText(value)}
        value={text}
        placeholder="Write here"
        placeholderTextColor="black"
      />
    </SafeAreaView>
  );
}
