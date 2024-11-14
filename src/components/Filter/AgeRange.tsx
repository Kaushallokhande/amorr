import React, { useState } from 'react';
import { View, Text} from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import Switch from '../Switch';

const AgeRange= () => {
  const [ageRange, setAgeRange] = useState([18, 20]);
  const [expandSearch, setExpandSearch] = useState(true);
  const [isEnabled,setIsEnabled]=useState(false);

  const handleSliderChange = (values) => {
    setAgeRange(values);
  };

  return (
    <View className=" bg-[#F5E0F7] rounded-2xl p-3 ">
      {/* Age Range Text */}
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-base font-medium text-gray-800">Age Range</Text>
        <Text className="text-base font-medium text-gray-800">{`${ageRange[0]}-${ageRange[1]}`}</Text>
      </View>

      {/* Range Slider */}
      <MultiSlider
        values={ageRange}
        onValuesChange={handleSliderChange}
        min={18}
        max={100}
        step={1}
        selectedStyle={{
          backgroundColor: '#5108C4', // Track filled color
        }}
        unselectedStyle={{
          backgroundColor: 'gray',  // Track unfilled color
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
        className='translate-x-4'
      />

      {/* Toggle Switch */}
      <View className="flex-row m-4">
        <Text className=" text-gray-600">
          Show Profiles Slightly Beyond My Preferred Distance If I Run Out Of Matches.
        </Text>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Switch value={isEnabled} onValueChange={setIsEnabled} />
        </View>
      </View>
    </View>
  );
};

export default AgeRange;
