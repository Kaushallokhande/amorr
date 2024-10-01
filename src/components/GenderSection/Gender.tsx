import {View, Text, Image,TouchableOpacity} from 'react-native';
import {React, useState} from 'react';
import Male from '../../../assets/Male.png'
import Female from '../../../assets/Female.png';
import Other from '../../../assets/Other.png';
export default function GenderSelector({selectedGender, setSelectedGender} : any) {

  return (
    <View className="m-2">
      <TouchableOpacity
        onPress={() => setSelectedGender('male')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid ${selectedGender === 'male' ? 'bg-blueText' : 'border-purple-500'
          }`}
      >
        <Image source={Male} />
        <Text className={`${selectedGender === 'male' ? "text-white" : "text-defaultText"} text-2xl p-3`}>Male</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('female')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid ${selectedGender === 'female' ? 'bg-blueText' : 'border-purple-500'
          }`}
      >
        <Image source={Female} />
        <Text className={`${selectedGender === 'female' ? "text-white" : "text-defaultText"} text-2xl p-3`}>Female</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('Nonbinary')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid ${selectedGender === 'Nonbinary' ? 'bg-blueText' : 'border-purple-500'
          }`}
      >
        <Image source={Other} />
        <Text className={`${selectedGender === 'Nonbinary' ? "text-white" : "text-defaultText"} text-2xl p-3`}>Non-Binary</Text>
      </TouchableOpacity>
    </View>
  );
}
