import React from 'react';
import {SafeAreaView, TextInput} from 'react-native';

export default function TextArea({text, onChangeText}) {
  return (
    <SafeAreaView className="m-3">
      <TextInput
        className="rounded-lg border border-violet-600 text-defaultText px-4"
        onChangeText={onChangeText}
        value={text}
        placeholder="Write some thing"
        placeholderTextColor="black"
      />
    </SafeAreaView>
  );
}
