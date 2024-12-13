import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import Switch from '../Switch';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

const AgeRange = ({ finalFilterdata, setFinalFilterData }) => {
  const {ageRange} = finalFilterdata;
  const [LocalAgeRange, setLocalAgeRange] = useState({ min: ageRange.min, max: ageRange.max });
  const [isEnabled, setIsEnabled] = useState(false);

  const handleSliderChange = (values) => {
    setLocalAgeRange({ min: values[0], max: values[1] });
    /*
     Changed By : Om Singh
     Changed on : 12-12-2024
     Changing Reason :  To implement real time
                        values update when bar is being moved,
                        So I just called this function below,
                        which was already defined but not called here.
     */
    handleSliderChangeFinish(values);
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
    <View className=" bg-white rounded-2xl p-3 rounded-2xl border border-[#CACACA]">
      {/* Age Range Text */}
      <View className="flex-row justify-between items-center mb-3">
        <Text
            style={{ fontSize: rf(1.8) }}
            className="font-bold text-black">Age Range</Text>
        <Text
            style={{ fontSize: rf(1.8) }}
            className="font-bold text-gray-800">{`${ageRange.min}-${ageRange.max}`}</Text>
      </View>

      {/* Range Slider */}
      <View className="w-[100%] items-center">
      <MultiSlider
        values={[LocalAgeRange.min, LocalAgeRange.max]}
        onValuesChange={handleSliderChange}
        onValuesChangeFinish={handleSliderChangeFinish} // Updates finalFilterdata when slider is released
        min={18}
        max={100}
        step={1}
        sliderLength={wp('80%')}
        className="w-[100]"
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
      </View>

      {/* Toggle Switch */}
      <View className="flex-row justify-between">
        <Text
            style={{ fontSize: rf(1.8) }}
            className="text-black w-[85%] font-bold">
          Show Profiles Slightly Beyond My Preferred Distance If I Run Out Of
          Matches.
        </Text>
        <View className="justify-center items-end w-[15%]">
          <Switch value={isEnabled} onValueChange={setIsEnabled} />
        </View>
      </View>
    </View>
  );
};

export default AgeRange;
