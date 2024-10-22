import {View, Text, Image,TouchableOpacity} from 'react-native';
import {React, useState} from 'react';
import Male from '../../../assets/Male.png'
import Female from '../../../assets/Female.png';
import Other from '../../../assets/Other.png';
export default function GenderSelector({selectedGender, setSelectedGender} : any) {

  return (
    <View className="m-2">
      <TouchableOpacity
        onPress={() => setSelectedGender('m')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid border-blueText ${selectedGender === 'm' ? 'bg-blueText' : ''}`}
      >
        <Image source={Male} />
        <Text className={`${selectedGender === 'm' ? "text-white" : "text-defaultText"} text-2xl p-3`}>Male</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('f')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid border-blueText ${selectedGender === 'f' ? 'bg-blueText' : ''}`}
      >
        <Image source={Female} />
        <Text className={`${selectedGender === 'f' ? "text-white" : "text-defaultText"} text-2xl p-3`}>Female</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setSelectedGender('o')}
        className={`border flex-row rounded-lg p-2 m-3 border-solid border-blueText ${selectedGender === 'o' ? 'bg-blueText' : ''}`}
      >
        <Image source={Other} />
        <Text className={`${selectedGender === 'o' ? "text-white" : "text-defaultText"} text-2xl p-3`}>Non-Binary</Text>
      </TouchableOpacity>
    </View>
  );
}
