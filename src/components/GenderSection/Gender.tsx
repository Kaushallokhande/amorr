<<<<<<< HEAD:src/components/GenderSection/Gender.tsx
import {View, Text, Image,TouchableOpacity} from 'react-native';
import {React,useState} from 'react';
import Male from '../../../assets/Male.png'
import Female from '../../../assets/Female.png';
import Other from '../../../assets/Other.png';
export default function Gender({selectedGender,setSelectedGender}) {
=======
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { React, useState } from 'react';
import Male from '../../assets/Male.png';
import Female from '../../assets/Female.png';
import Other from '../../assets/Other.png';
export default function Gender() {
  const [selectedGender, setSelectedGender] = useState('');
>>>>>>> 2a9f1f887984d96e8b5fa89b23906d01c759445a:src/components/Gender.tsx
  return (
    <View className="m-2">
      <TouchableOpacity
        onPress={() => setSelectedGender('male')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid ${selectedGender === 'male' ? 'bg-purple-400' : 'border-purple-500'
          }`}
      >
        <Image source={Male} />
        <Text className="text-defaultText text-2xl p-3">Male</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('female')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid ${selectedGender === 'female' ? 'bg-purple-400' : 'border-purple-500'
          }`}
      >
        <Image source={Female} />
        <Text className="text-defaultText text-2xl p-3">Female</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('Nonbinary')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid ${selectedGender === 'Nonbinary' ? 'bg-purple-400' : 'border-purple-500'
          }`}
      >
        <Image source={Other} />
        <Text className="text-defaultText text-2xl p-3">Non-Binary</Text>
      </TouchableOpacity>
    </View>
  );
}
