import { View, Image, Text, Button } from 'react-native';
import { useState } from 'react';
import React from 'react';
import BirthDateImg from '../../assets/BirthdateImg.png';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { ProgressBar } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import DateTimePicker from '@react-native-community/datetimepicker';
import PromptAndAnswers from './auth/register/PromptAndAnswers';
import { NavigationAction, useNavigation } from '@react-navigation/native';
import AuthButton from '../components/AuthButton';


export default function BirthDatePage({navigation}:any) {
  const [birthDate, setBirthDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const navigate=useNavigation();

  const onDateChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate || birthDate;
    setShowPicker(false);
    setBirthDate(currentDate);
  };

  const resetHandler = () => {
    setBirthDate(new Date());
  };

  const showDatePicker = () => {
    setShowPicker(true);
  };

  return (
    <ScrollView className="flex-1">
      <View>
        <LinearGradient
          colors={['#994ECC', '#5108C4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}>
          <ProgressBar progress={0.15} className="h-3" />
        </LinearGradient>
      </View>
      <View className="items-center m-8 mt-[50px]">
        <Image className="w-full m-3" source={BirthDateImg} />
      </View>
      <Text className="text-defaultText text-center text-3xl font-bold">
        When's your Birthday?
      </Text>
      <Text className="text-defaultText opacity-50 text-center text-sm mb-8 w-[80%] mx-auto">
        Your Age Information will be Updated On your Profile Page And will be
        Publicaly displayed On your Dashboard
      </Text>

      <View className="px-[30px]">
        <TouchableOpacity onPress={showDatePicker} className="bg-inputBg2 p-4 rounded-lg text-center">
          <Text className="text-defaultText">Select Birthdate</Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={birthDate}
            mode="date"
            display="default"
            onChange={onDateChange}
            maximumDate={new Date()}
          />
        )}

        <Text className="text-md mt-4 p-4 bg-inputBg2 w-1/2 rounded-lg mx-auto text-center text-defaultText">
          {birthDate.toLocaleDateString()}
        </Text>
      </View>

      <TouchableOpacity className="justify-center mx-auto mt-4">
        <Text
          className="text-blue-400 text-lg w-20 text-center rounded-3xl p-2 bg-[#D3D3D3]"
          onPress={resetHandler}>
          Reset
        </Text>
      </TouchableOpacity>

      {/* <TouchableOpacity className="mt-[140] p-10">
        <Button
          title="Continue"
          disabled={!birthDate}
          color={!birthDate ? '#ccc' : '#6200EE'}
          className="mt-6 opacity-50 rounded-2xl"
        />
      </TouchableOpacity> */}
      <View className="mt-[90px] p-4 w-full">
        {/* <TouchableOpacity
          className="shadow w-full"
          style={{
            shadowColor: '#7A00E640',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.8,
            shadowRadius: 10,
            elevation: 8,
          }}
          onPress={() => navigate('Gender')}>
          <LinearGradient
            className="rounded-xl"
            colors={['#994ECC', '#5108C4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <Text className="p-3 text-xl text-center text-[#FFFFFF]">
              Continue
            </Text>
          </LinearGradient>
        </TouchableOpacity> */}
           <AuthButton navigation={navigation} btnLabel="Continue" navTo={'Gender'}/>
      </View>
   
    </ScrollView>
  );
}
