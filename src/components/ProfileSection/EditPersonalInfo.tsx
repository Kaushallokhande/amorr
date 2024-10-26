import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Ionicons library

const EditPersonalInfo = ({personalInfo, setPersonalInfo}: any) => {
  const [editingField, setEditingField] = useState(null); // Track which field is being edited
  const [charCount, setcharCount] = useState(0);
  // Function to update specific field value in personalInfo
  const handleChange = (field: string, value: string | any[]) => {
    if (field === 'bio' && value.length > 500) {
      return; // Limit to 500 characters for 'bio' field
    }
    if (field === 'bio' && value.length < 500) {
      setcharCount(value.length);
    }
    setPersonalInfo((prevInfo: any) => ({
      ...prevInfo,
      [field]: value, // Update the specific field's value
    }));
  };

  // Handle field editing mode
  const handleFieldEdit = (field: any) => {
    setEditingField(field); // Set the field to be editable
  };

  // Save the field and exit editing mode
  const handleSave = () => {
    setEditingField(null); // Exit editing mode
  };

  const infoArray = [
    {label: 'Name', field: 'name', value: personalInfo.name},
    {label: 'Location', field: 'location', value: personalInfo.location},
    {label: 'Bio', field: 'bio', value: personalInfo.bio, isTextArea: true},
    {label: 'Height', field: 'height', value: `${personalInfo.height} Cm`},
    {label: 'Birthday', field: 'birthday', value: personalInfo.birthday},
    {label: 'Education', field: 'education', value: personalInfo.education},
  ];

  return (
    <View
      style={{padding: 10, backgroundColor: '#F5E0F7', borderRadius: 20}}
      className="mb-4 mt-6">
      <Text
        style={{fontSize: 18, fontWeight: 'bold', marginBottom: 10}}
        className="text-defaultText font-bold">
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
                value={personalInfo[info.field]}
                onChangeText={text => handleChange(info.field, text)}
                style={{
                  padding: 10,
                  backgroundColor: 'white',
                  borderRadius: 10,
                  height: info.isTextArea ? 100 : 40,
                  textAlignVertical: 'top',
                }}
                className="text-defaultText ftext-md"
              />
              {info.isTextArea && (
                <Text style={{fontSize: 12, color: 'gray', textAlign: 'right'}}>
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
                <Text style={{color: 'white', fontWeight: 'bold'}}>Save</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => handleFieldEdit(info.field)} // Trigger edit mode
              className="flex-row justify-between p-3 bg-white rounded-lg">
              <Text className="text-black">{info.label}</Text>
              <Text
                style={{color: 'black', fontSize: 16}}
                className="text-defaultText flex flex-row items-center">
                <Text className="text-lightGrayText">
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
    </View>
  );
};

export default EditPersonalInfo;

// COMMENTS BY AYUSH
// now you can use react-native-vector-icons like I did here in line 105-110...
