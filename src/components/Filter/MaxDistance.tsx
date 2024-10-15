import Slider from '@react-native-community/slider';
import React, {useState} from 'react';
import {View, Text} from 'react-native';
import Switch from '../Switch';
const MaxDistance = () => {
  // State for the slider and the toggle
  const [distance, setDistance] = useState(5);
  const [expandSearch, setExpandSearch] = useState(true);
  const [isEnabled,setIsEnabled]=useState(false);
  return (
    <View className="p-3 mt-3 bg-white rounded-xl border border-purple-300">
      {/* Maximum Distance */}
      <View className="flex-row justify-between mb-2">
        <Text className="text-sm text-defaultText">Maximum Distance</Text>
        <Text className="text-sm text-defaultText">{distance} Km</Text>
      </View>

      {/* Slider for Maximum Distance */}
      <Slider
        value={distance}
        onValueChange={setDistance}
        minimumValue={1}
        maximumValue={100}
        step={1}
        className="mb-2"
        minimumTrackTintColor="purple" // Color for the filled portion
        maximumTrackTintColor="gray" // Color for the unfilled portion
        thumbTintColor="blue"
        style={{height: 40}} // Increase the height of the track
        
        thumbStyle={{
          width: 30, // Increase the thumb width
          height: 30, // Increase the thumb height
          borderRadius: 15, // Make the thumb circular
        }}
      />

      {/* Show Profiles Further Away Toggle */}
      <View className="flex-row justify-between items-center m-4">
        <Text className="text-xs text-defaultText">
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
