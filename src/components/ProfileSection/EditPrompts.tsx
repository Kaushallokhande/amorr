import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

export default function EditPrompts({finalData, setFinalData}) {
  const {promptsAnswers} = finalData;
  const [holded, setHolded] = useState([]);

  const navigation = useNavigation();

  const deletePrompt = indexToDelete => {
    const updatedPrompts = prompts.filter(
      (_, index) => index !== indexToDelete,
    );
    setFinalData({...finalData, prompts: updatedPrompts});
  };

  const handleHold = (index) => {
    if( !holded.includes(index) )
      setHolded([...holded, index]);
  };

  const handleLeaveHold = (index) => {
    setHolded((prevNumbers) => prevNumbers.filter((num) => num !== index));
  };

  return (
    <View
      className="mt-6 p-4 bg-[#FFFFFF] rounded-2xl border border-gray-300"
      style={styles.container}>
      <Text 
        style={{fontSize: rf(2.3), fontWeight: 'bold', marginBottom: 10}}
        className="text-defaultText font-bold pl-1">Prompts:</Text>

      {promptsAnswers.map((prompt, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => navigation.navigate('PromptAndAnswers')}
          activeOpacity={1}
          onPressIn={() => handleHold(index)}
          onPressOut={() => handleLeaveHold(index)}
          style={styles.promptContainer}
          className={holded.includes(index) 
            ? "bg-[#F5E0F7] rounded-2xl p-3 rounded-lg" 
            : "bg-[#F0F0F0] rounded-2xl p-3"}>
          <Text style={styles.promptQuestion}>{prompt.prompt}</Text>
          <Text style={styles.promptAnswer}>{prompt.ans}</Text>
        </TouchableOpacity>
      ))}

      {promptsAnswers.length < 3 && (
        <TouchableOpacity
          onPress={() => navigation.navigate('PromptAndAnswers')}
          className="p-3">
          <View style={styles.addPromptContainer}>
            <Text style={styles.addPromptText}>
              Click here to add more prompts
            </Text>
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
