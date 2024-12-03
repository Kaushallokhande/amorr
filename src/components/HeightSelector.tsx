

import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function HeightSelector({ navigation, selectedHeight, setSelectedHeight }: any) {
  const [heightCm, setHeightCm] = useState(167); // Initial height for 5'6"

  // Heights from 4'0" to 7'11"
  const heightOptions = [];
  for (let feet = 4; feet <= 6; feet++) {
    for (let inches = 0; inches < 12; inches++) {
      heightOptions.push(`${feet}'${inches}"`);
    }
  }

  // Convert height string to centimeters
  const convertToCm = (height: string) => {
    const [feet, inches] = height.split(/['"]/).map(Number);
    const totalInches = feet * 12 + inches;
    const cm = (totalInches * 2.54).toFixed(0);
    setHeightCm(parseInt(cm));
  };

  const handleReset = () => {
    setSelectedHeight('5\'6"');
    setHeightCm(167);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', padding: 10 }}>

      {/* Height Selection Dropdown */}
      <View className="flex-row items-center gap-3">
        <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10, marginBottom: 20 }}>
          <Picker
            selectedValue={selectedHeight}
            style={{ width: 200, color: '#666' }}
            onValueChange={(itemValue) => {
              setSelectedHeight(heightCm);
              convertToCm(itemValue);
            }}
          >
            {heightOptions.map((option) => (
              <Picker.Item className="text-defaultText" key={option} label={option} value={option} />
            ))}
          </Picker>
        </View>
      
      </View>

    
      <Text style={{ fontSize: 18, marginBottom: 20, color: '#666' }}>{heightCm} cm</Text>

      <TouchableOpacity
        onPress={handleReset}
        style={{ marginBottom: 20, backgroundColor: '#E0E0E0', padding: 10, borderRadius: 5 }}
      >
        <Text style={{ color: '#8A2BE2' }}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}
