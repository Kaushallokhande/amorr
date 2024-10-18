// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Image, TextInput } from 'react-native';
// import { Picker } from '@react-native-picker/picker';

// export default function HeightSelector({ navigation }: any) {
//   const [feet, setFeet] = useState('5');
//   const [inches, setInches] = useState('6');
//   const [unit, setUnit] = useState('ft');
//   const [heightCm, setHeightCm] = useState(175);

//   // Convert height to centimeters
//   const convertToCm = (feet: string, inches: string) => {
//     const totalInches = parseInt(feet) * 12 + parseInt(inches);
//     const cm = (totalInches * 2.54).toFixed(0); // Convert inches to cm
//     setHeightCm(parseInt(cm));
//   };

//   const handleReset = () => {
//     setFeet('5');
//     setInches('6');
//     setUnit('ft');
//     setHeightCm(175);
//   };

//   return (
//     <View style={{ flex: 1, alignItems: 'center', padding: 10 }}>

//       {/* Height Selection Dropdowns */}
//       <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
//         {/* Feet Dropdown */}
//         <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10, marginRight: 10 }}>
//           <Picker selectedValue={feet} style={{ width: 200 }} onValueChange={(itemValue) => {
//             setFeet(itemValue);
//             convertToCm(itemValue, inches);
//           }}>
//             <Picker.Item label="5'" value="5" />
//             <Picker.Item label="6'" value="6" />
//             <Picker.Item label="7'" value="7" />
//           </Picker>
//         </View>

//         {/* Unit Dropdown */}
//         <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10 }}>
//           <Picker selectedValue={unit} style={{ width: 100 }} onValueChange={(itemValue) => setUnit(itemValue)}>
//             <Picker.Item label="Ft." value="ft" />
//             <Picker.Item label="Cm." value="cm" />
//           </Picker>
//         </View>
//       </View>

//       {/* Display Converted Height in CM */}
//       <Text style={{ fontSize: 18, marginBottom: 20 }}>{heightCm} cm</Text>

//       {/* Reset Button */}
//       <TouchableOpacity onPress={handleReset} style={{ marginBottom: 20, backgroundColor: '#E0E0E0', padding: 10, borderRadius: 5 }}>
//         <Text style={{ color: '#8A2BE2' }}>Reset</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function HeightSelector({ navigation }: any) {
  const [selectedHeight, setSelectedHeight] = useState('5\'6"');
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
              setSelectedHeight(itemValue);
              convertToCm(itemValue);
            }}
          >
            {heightOptions.map((option) => (
              <Picker.Item className="text-defaultText" key={option} label={option} value={option} />
            ))}
          </Picker>
        </View>
        {/* <View style={{ borderWidth: 1, borderColor: '#8A2BE2', borderRadius: 10, marginBottom: 20 }}>
          <Picker
            selectedValue={selectedHeight}
            style={{ width: 100, color: '#666' }}
            onValueChange={(itemValue) => {
              setSelectedHeight(itemValue);
              convertToCm(itemValue);
            }}
          >
            <Picker.Item className="text-defaultText" label="ft." value="ft" />
            <Picker.Item className="text-defaultText" label="ft." value="ft" />
          </Picker>
        </View> */}
      </View>

      {/* Display Converted Height in CM */}
      <Text style={{ fontSize: 18, marginBottom: 20, color: '#666' }}>{heightCm} cm</Text>

      {/* Reset Button */}
      <TouchableOpacity
        onPress={handleReset}
        style={{ marginBottom: 20, backgroundColor: '#E0E0E0', padding: 10, borderRadius: 5 }}
      >
        <Text style={{ color: '#8A2BE2' }}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}
