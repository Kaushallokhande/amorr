import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function HeightSelector({ navigation }: any) {
  const [feet, setFeet] = useState('5');
  const [inches, setInches] = useState('6');
  const [unit, setUnit] = useState('ft');
  const [heightCm, setHeightCm] = useState(175);

  // Convert height to centimeters
  const convertToCm = (feet: string, inches: string) => {
    const totalInches = parseInt(feet) * 12 + parseInt(inches);
    const cm = (totalInches * 2.54).toFixed(0); // Convert inches to cm
    setHeightCm(parseInt(cm));
  };

  const handleReset = () => {
    setFeet('5');
    setInches('6');
    setUnit('ft');
    setHeightCm(175);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', padding: 10, backgroundColor: '#f9f9f9' }}>
      {/* Back Button */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ alignSelf: 'flex-start', marginBottom: 20 }}>
        <Text>← Back</Text>
      </TouchableOpacity>

      {/* Title */}
      {/* <Text style={{ fontSize: 24, fontWeight: 'bold', marginVertical: 20 }}>What’s Your Height?</Text>
      <Text style={{ textAlign: 'center', marginBottom: 20 }}>
        Your Height Information Will Be Updated On Your Profile Page And This Will Be Displayed Publicly On Your Dashboard
      </Text> */}

      {/* Height Selection Dropdowns */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
        {/* Feet Dropdown */}
        <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10, marginRight: 10 }}>
          <Picker selectedValue={feet} style={{ width: 80 }} onValueChange={(itemValue) => {
            setFeet(itemValue);
            convertToCm(itemValue, inches);
          }}>
            <Picker.Item label="5'" value="5" />
            <Picker.Item label="6'" value="6" />
            <Picker.Item label="7'" value="7" />
          </Picker>
        </View>

        {/* Inches Dropdown */}
        <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10, marginRight: 10 }}>
          <Picker selectedValue={inches} style={{ width: 80 }} onValueChange={(itemValue) => {
            setInches(itemValue);
            convertToCm(feet, itemValue);
          }}>
            <Picker.Item label="0\" value="0" />
            <Picker.Item label="1\" value="1" />
            <Picker.Item label="2\" value="2" />
            {/* Add more options as necessary */}
          </Picker>
        </View>

        {/* Unit Dropdown */}
        <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10 }}>
          <Picker selectedValue={unit} style={{ width: 100 }} onValueChange={(itemValue) => setUnit(itemValue)}>
            <Picker.Item label="Ft." value="ft" />
            <Picker.Item label="Cm." value="cm" />
          </Picker>
        </View>
      </View>

      {/* Display Converted Height in CM */}
      <Text style={{ fontSize: 18, marginBottom: 20 }}>{heightCm} cm</Text>

      {/* Reset Button */}
      <TouchableOpacity onPress={handleReset} style={{ marginBottom: 20, backgroundColor: '#E0E0E0', padding: 10, borderRadius: 5 }}>
        <Text style={{ color: '#8A2BE2' }}>Reset</Text>
      </TouchableOpacity>

      {/* Continue Button */}
      <TouchableOpacity
        style={{
          backgroundColor: '#8A2BE2',
          paddingVertical: 15,
          paddingHorizontal: 80,
          borderRadius: 25,
          marginTop: 20,
        }}
        onPress={() => alert(`Height: ${feet}'${inches}" (${heightCm} cm)`)}
      >
        <Text style={{ color: '#fff', fontSize: 18 }}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}
