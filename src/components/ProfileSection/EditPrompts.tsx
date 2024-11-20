import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function EditPrompts({ finalData, setFinalData }) {
  const { promptsAnswers } = finalData;
 // console.log(promptsAnswers);
  const navigation = useNavigation();

  // Function to delete a prompt
  const deletePrompt = (indexToDelete) => {
    const updatedPrompts = prompts.filter((_, index) => index !== indexToDelete);
    setFinalData({ ...finalData, prompts: updatedPrompts });
  };

  return (
    <View className='bg-white p-1 elevated rounded-2xl' style={styles.container}>
      <Text style={styles.title}>Prompts:</Text>

      {promptsAnswers.map((prompt, index) => (
        //console.log(prompt.prompt);
        <View key={index} style={styles.promptContainer} className='bg-[#F0F0F0] rounded-2xl p-3 m-3'>
          <Text style={styles.promptQuestion}>{prompt.prompt}</Text>
          <Text  style={styles.promptAnswer}>{prompt.ans}</Text>

  
        </View>
      ))}

      {promptsAnswers.length < 3 && (
        <TouchableOpacity
          onPress={() => navigation.navigate('PromptAndAnswers')} className='p-3'>
          <View style={styles.addPromptContainer} >
            <Text style={styles.addPromptText}>Click here to add more prompts</Text>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingBottom: 20,
  },
  title: {
    fontSize: 20,
    margin: 8,
    fontWeight: 'bold',
    color: '#4A4A4A',
  },
  promptContainer: {
    borderRadius: 10,
    marginBottom: 10,
    position: 'relative',
  },
  promptQuestion: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: 16,
    marginBottom: 5,
  },
  promptAnswer: {
    color: '#555',
    fontSize: 14,
  },
  deleteButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#FF6B6B',
  },
  deleteButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  addPromptContainer: {
    borderStyle: 'dotted',
    borderWidth: 2,
    borderColor: '#E9A8F2',
    backgroundColor: '#F0F0F0',
    padding: 20,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  addPromptText: {
    color: '#555',
    textAlign: 'center',
    fontSize: 16,
  },
});
