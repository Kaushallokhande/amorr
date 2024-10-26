import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
export default function EditPrompts({ prompts ,setPrompts}) {
    const navigation=useNavigation();
  

  // Function to delete a prompt
  const deletePrompt = (indexToDelete) => {
    setPrompts(prompts.filter((_, index) => index !== indexToDelete));
  };

  return (
    <View style={{ margin: 10, position: 'relative' }}>
      <Text className="text-defaultText" style={{ fontSize: 20, margin: 8, fontWeight: 'bold' }}>Prompts:</Text>
      {prompts.map((prompt, index) => (
        <View
          key={index}
          style={{
            marginBottom: 10,
            backgroundColor: '#F5E0F7',
            padding: 10,
            borderRadius: 10,
            position: 'relative',
          }}>
          <Text style={{ fontWeight: 'bold', color: '#000' }}>{prompt.question}</Text>
          <Text style={{ color: '#000' }}>{prompt.answer}</Text>
          <TouchableOpacity
            onPress={() => deletePrompt(index)}
            className="bg-slate-300"
            style={{
              position: 'absolute',
              top: 1,
              right: 1,
              width: 20,
              height: 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 10,
            }}>
            <Text style={{ color: '#000' }}>X</Text>
          </TouchableOpacity>
        </View>
      ))}

      {/* Show this dotted border if there are less than 3 prompts */}
      {prompts.length < 3 && (
        <TouchableOpacity onPress={() => navigation.navigate('PromptAndAnswers')} >
          <View
            style={{
              borderStyle: 'dotted',
              borderWidth: 3,
              borderColor: '#E9A8F2',
              backgroundColor: '#F0F0F0',
              padding: 20,
              borderRadius: 10,
              marginTop: 10,
            }}>
            <Text style={{ color: '#111', textAlign: 'center' }}>
              Click here to add more prompts
            </Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}
