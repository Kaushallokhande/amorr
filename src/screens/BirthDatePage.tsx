import {View, Image, Text, Button} from 'react-native';
import {useState} from 'react';
import React from 'react';
import {ScrollView, TouchableOpacity} from 'react-native-gesture-handler';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function BirthDatePage({formData, setFormData}: any) {
  const [birthDate, setBirthDate] = useState<any>(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onDateChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate || birthDate;
    setShowPicker(false);
    setBirthDate(currentDate);
    setFormData({...formData, dob: currentDate});
  };

  const resetHandler = () => {
    setBirthDate(new Date());
  };

  const showDatePicker = () => {
    setShowPicker(true);
  };

  return (
    <ScrollView className="flex-1">
      <View className="px-[30px]">
        <TouchableOpacity
          onPress={showDatePicker}
          className="border-2 border-blueText p-4 rounded-3xl text-center">
          <Text className="text-defaultText text-center">
            {birthDate?.toLocaleDateString() || 'Select Birthdate'}
          </Text>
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
      </View>

      <TouchableOpacity
        className="justify-center mx-auto mt-12"
        onPress={resetHandler}>
        <Text className="text-blue-400 text-lg w-20 text-center rounded-3xl p-2 bg-[#D3D3D3]">
          Reset
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
