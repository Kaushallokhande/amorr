import Slider from '@react-native-community/slider';
import React, {useState} from 'react';
import {View, Text} from 'react-native';
import Switch from '../Switch';

const MaxDistance = ({finalFilterdata, setFinalFilterData}) => {
  // State for the slider and the toggle
  const {expandSearch} = finalFilterdata;
  const [distance, setDistance] = useState(5);
  const [isEnabled, setIsEnabled] = useState(false);

  // Function to handle slider completion
  const handleSliderComplete = value => {
    setFinalFilterData(prevState => ({
      ...prevState,
      expandSearch: value,
    }));
  };

  return (
    <View className="p-3 mt-1 bg-white rounded-xl border border-purple-300">
      {/* Maximum Distance */}
      <View className="flex-row justify-between mb-2">
        <Text className="text-sm text-defaultText">Maximum Distance</Text>
        <Text className="text-sm text-defaultText">{distance} Km</Text>
      </View>
      <Slider
        value={distance}
        onValueChange={value => setDistance(value)}
        onSlidingComplete={handleSliderComplete} // Updates when sliding is complete
        minimumValue={1}
        maximumValue={100}
        step={1}
        className="mb-2"
        minimumTrackTintColor="purple" // Color for the filled portion
        maximumTrackTintColor="gray" // Color for the unfilled portion
        thumbTintColor="blue"
        style={{height: 25}} // Increase the height of the track
        thumbStyle={{
          width: 30, // Increase the thumb width
          height: 30, // Increase the thumb height
          borderRadius: 15, // Make the thumb circular
        }}
      />

      {/* Show Profiles Further Away Toggle */}
      <View className="flex-row justify-between items-center">
        <Text className="w-[80%] text-defaultText">
          Show Profiles Further Away If I Run Out Of Matches.
        </Text>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Switch value={isEnabled} onValueChange={setIsEnabled} />
        </View>
      </View>
    </View>
  );
};

export default MaxDistance;
