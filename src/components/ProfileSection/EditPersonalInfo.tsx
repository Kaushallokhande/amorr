import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Ionicons library

const EditPersonalInfo = ({personalInfo, setPersonalInfo}) => {
  const [editingField, setEditingField] = useState(null); // Track which field is being edited
  const [charCount, setcharCount] = useState(0);
  // Function to update specific field value in personalInfo
  const handleChange = (field, value) => {
    if (field === 'bio' && value.length > 500) {
      return; // Limit to 500 characters for 'bio' field
    }
    if (field === 'bio' && value.length < 500) setcharCount(value.length);
    setPersonalInfo(prevInfo => ({
      ...prevInfo,
      [field]: value, // Update the specific field's value
    }));
  };

  // Handle field editing mode
  const handleFieldEdit = field => {
    setEditingField(field); // Set the field to be editable
  };

  // Save the field and exit editing mode
  const handleSave = () => {
    setEditingField(null); // Exit editing mode
  };

  const infoArray = [
    {label: 'Name', field: 'name', value: personalInfo.name},
    {label: 'Age', field: 'age', value: personalInfo.age},
    {label: 'Location', field: 'location', value: personalInfo.location},
    {label: 'Bio', field: 'bio', value: personalInfo.bio, isTextArea: true},
    {label: 'Height', field: 'height', value: `${personalInfo.height} Cm`},
    {label: 'Birthday', field: 'birthday', value: personalInfo.birthday},
    {label: 'Education', field: 'education', value: personalInfo.education},
  ];

  return (
    <View
      style={{padding: 10, backgroundColor: '#F5E0F7', borderRadius: 20}}
      className="mb-4">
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
                  padding: 5,
                  backgroundColor: 'white',
                  borderRadius: 10,
                  height: info.isTextArea ? 100 : 40,
                  textAlignVertical: 'top',
                }}
                className="text-defaultText ftext-sm"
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
              style={{
                padding: 10,
                backgroundColor: 'white',
                borderRadius: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
              className="text-defaultText">
              <Text className="text-defaultText">{info.label}</Text>
              <Text
                style={{color: 'black', fontSize: 16}}
                className="text-defaultText">
                {info.value} ➡️
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </View>
  );
};

export default EditPersonalInfo;
