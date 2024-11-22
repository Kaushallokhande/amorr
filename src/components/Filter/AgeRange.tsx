import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import Switch from '../Switch';

const AgeRange = ({ finalFilterdata, setFinalFilterData }) => {
  const {ageRange} = finalFilterdata;
  const [LocalAgeRange, setLocalAgeRange] = useState({ min: ageRange.min, max: ageRange.max });
  const [isEnabled, setIsEnabled] = useState(false);

  const handleSliderChange = (values) => {
    setLocalAgeRange({ min: values[0], max: values[1] });
  };

  const handleSliderChangeFinish = (values) => {
    // Update parent state when the slider interaction finishes
    setFinalFilterData((prevdata) => ({
      ...prevdata,
      ageRange: {
        min: values[0],
        max: values[1],
      },
    }));
  };

  const handleManualInput = (value, type) => {
    const parsedValue = parseInt(value, 10);
    if (!isNaN(parsedValue)) {
      setFinalFilterData((prevdata) => ({
        ...prevdata,
        ageRange: {
          ...prevdata.ageRange,
          [type]: parsedValue,
        },
      }));
    }
  };

  return (
    <View className=" bg-[#F5E0F7] rounded-2xl p-3">
      {/* Age Range Text */}
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-base font-medium text-gray-800">Age Range</Text>
        <Text className="text-base font-medium text-gray-800">{`${ageRange.min}-${ageRange.max}`}</Text>
      </View>

      {/* Manual Input Fields */}
      <View className="flex-row justify-between mb-3">
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 5,
            color: 'black',
            padding: 8,
            width: '45%',
            textAlign: 'center',
          }}
          keyboardType="numeric"
          value={ageRange.min.toString()}
          onChangeText={(value) => handleManualInput(value, 'min')}
          placeholder="Min Age"
        />
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 5,
            color: 'black',
            padding: 8,
            width: '45%',
            textAlign: 'center',
          }}
          keyboardType="numeric"
          value={ageRange.max.toString()}
          onChangeText={(value) => handleManualInput(value, 'max')}
          placeholder="Max Age"
        />
      </View>

      {/* Range Slider */}
      <MultiSlider
        values={[LocalAgeRange.min, LocalAgeRange.max]}
        onValuesChange={handleSliderChange}
        onValuesChangeFinish={handleSliderChangeFinish} // Updates finalFilterdata when slider is released
        min={18}
        max={100}
        step={1}
        selectedStyle={{
          backgroundColor: '#5108C4', // Track filled color
        }}
        unselectedStyle={{
          backgroundColor: 'gray', // Track unfilled color
        }}
        trackStyle={{
          height: 3, // Track height
        }}
        markerStyle={{
          height: 20,
          width: 20,
          borderRadius: 12.5,
          backgroundColor: '#5108C4', // Thumb color
        }}
        className="translate-x-4"
      />

      {/* Toggle Switch */}
      <View className="flex-row m-4">
        <Text className=" text-gray-600">
          Show Profiles Slightly Beyond My Preferred Distance If I Run Out Of
          Matches.
        </Text>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Switch value={isEnabled} onValueChange={setIsEnabled} />
        </View>
      </View>
    </View>
  );
};

export default AgeRange;
