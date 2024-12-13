

import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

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
    setSelectedHeight(height);
  };

  const handleReset = () => {
    setSelectedHeight('5\'6"');
    setHeightCm(167);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', padding: hp('3')  }}>

      {/* Height Selection Dropdown */}
      <View className="flex-row items-center gap-3">
        <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10, marginBottom: 20 }}>
          <Picker
            selectedValue={selectedHeight}
            style={{ width: 200, color: '#666' }}
            onValueChange={(itemValue) => {
              convertToCm(itemValue);
            }}
          >
            {heightOptions.map((option) => (
              <Picker.Item className="text-defaultText" key={option} label={option} value={option} />
            ))}
          </Picker>
        </View>
      
      </View>

    
      <Text style={{ fontSize: rf(2.2), marginBottom: 20, color: '#666' }}>{heightCm} cm</Text>


      <TouchableOpacity
          className="w-[30%]"
          onPress={handleReset}>
          <Text
              className="text-blue-400 text-center rounded-3xl px-5 py-2 bg-[#D3D3D3]"
              style={{
                  paddingTop: hp('1'),
                  paddingBottom: hp('1'),
                  paddingRight: hp('2.5'),
                  paddingLeft: hp('2.5'),
                  fontSize: rf(1.8)
              }}>
            Reset
          </Text>
        </TouchableOpacity>

    </View>
  );
}
