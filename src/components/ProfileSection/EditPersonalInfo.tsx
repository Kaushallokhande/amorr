import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, Platform} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Ionicons library

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage as rf} from 'react-native-responsive-fontsize';
import {isDate} from 'moment';

const EditPersonalInfo = ({finalData, setFinalData}: any) => {
  const {userName, bio, city, height, dob, org} = finalData;
  console.log(finalData.org);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [charCount, setcharCount] = useState(0);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (event.type === 'dismissed') {
      return;
    }
    if (selectedDate) {
      handleChange('birthday', selectedDate.toISOString().split('T')[0]);
    }
  };
  const handleChange = (field: string, value: string | any[]) => {
    if (field === 'bio' && value.length > 500) {
      return;
    }
    if (field === 'bio' && value.length < 500) {
      setcharCount(value.length);
    }

    const fieldMapping: {[key: string]: string} = {
      name: 'userName',
      location: 'city',
      bio: 'bio',
      height: 'height',
      birthday: 'dob',
      education: 'org',
    };
    setFinalData((prevInfo: any) => ({
      ...prevInfo,
      [fieldMapping[field]]: value,
    }));
  };

  const handleFieldEdit = (field: any) => {
    setEditingField(field);
  };

  const handleSave = () => {
    setEditingField(null);
  };
  console.log(userName);
  const infoArray = [
    {label: 'Name', field: 'name', value: userName},
    {label: 'Location', field: 'location', value: city},
    {label: 'Bio', field: 'bio', value: bio, isTextArea: true},
    {label: 'Height', field: 'height', value: height},
    {label: 'Birthday', field: 'birthday', value: dob, isDate: true},
    {label: 'Education', field: 'education', value: org},
  ];

  return (
    <View style={{padding: 15, borderRadius: 20}}>
      <Text
        style={{fontSize: rf(2.3), fontWeight: 'bold', marginBottom: 10}}
        className="text-defaultText font-bold pl-1">
        Personal Information:
      </Text>

      {infoArray.map((info, index) => (
        <View key={index} style={{marginBottom: 15}}>
          {editingField === info.field ? (
            <View>
              <TextInput
                multiline={info.isTextArea}
                numberOfLines={info.isTextArea ? 4 : 1}
                maxLength={info.isTextArea ? 500 : undefined}
                value={finalData[info.value]}
                onChangeText={text => handleChange(info.field, text)}
                style={{
                  padding: 10,
                  backgroundColor: 'white',
                  borderRadius: 10,
                  height: info.isTextArea ? 100 : 40,
                  textAlignVertical: 'top',
                }}
                className="text-defaultText border border-[#878A93] text-md"
              />
              {info.isTextArea && (
                <Text
                  style={{
                    fontSize: rf(1.8),
                    color: 'gray',
                    textAlign: 'right',
                  }}>
                  {charCount}/500 characters
                </Text>
              )}
              <TouchableOpacity
                onPress={handleSave}
                style={{
                  backgroundColor: '#4CAF50',
                  padding: 10,
                  borderRadius: 10,
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                <Text
                  style={{color: 'white', fontWeight: 'bold', fontSize: rf(2)}}>
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => {
                handleFieldEdit(info.field);
                if (info.isDate) setShowDatePicker(true);
              }} 
              className="flex-row justify-between border border-[#878A93] p-3 bg-white rounded-lg">
              <Text style={{fontSize: rf(1.8)}} className="text-black">
                {info.label}
              </Text>
              <Text
                style={{color: 'black', fontSize: rf(1.8)}}
                className="text-gray-500 flex flex-row items-center">
                <Text className="text-gray-500">
                  {info.value && info.value.length > 25
                    ? `${info.value.slice(0, 25)}...`
                    : info.value}
                </Text>
                <Icon
                  name="chevron-right"
                  color="black"
                  size={20}
                  style={{marginLeft: 5}}
                />
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
      {showDatePicker && (
        <DateTimePicker
          value={new Date(dob || new Date())}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={new Date()}
        />
      )}
    </View>
  );
};

export default EditPersonalInfo;
