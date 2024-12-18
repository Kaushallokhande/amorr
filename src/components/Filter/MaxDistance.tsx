import Slider from '@react-native-community/slider';
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Switch from '../Switch';

const MaxDistance = ({ finalFilterdata, setFinalFilterData }: any) => {
  const [distance, setDistance] = useState(5);
  const [isEnabled, setIsEnabled] = useState(finalFilterdata.exceedDistance);

  const handleSliderComplete = (value: any) => {
    setFinalFilterData((prevState: any) => ({
      ...prevState,
      expandSearch: value,
    }));
  };

  return (
    <View className="p-3 mt-1 bg-white rounded-xl border border-purple-300">
      {/* Maximum Distance */}
      <View className="flex-row justify-between mb-2">
        <Text className="text-sm text-defaultText">Maximum Distance</Text>
        <Text className="text-sm text-defaultText">{finalFilterdata.distance} Km</Text>
      </View>
      <Slider
        value={finalFilterdata.distance}
        onValueChange={value => setFinalFilterData((prevState: any) => ({
          ...prevState,
          distance: value
        }))}
        onSlidingComplete={handleSliderComplete}
        minimumValue={1}
        maximumValue={100}
        step={1}
        className="mb-2"
        minimumTrackTintColor="purple"
        maximumTrackTintColor="gray"
        thumbTintColor="blue"
        style={{ height: 25 }}
        thumbStyle={{
          width: 30,
          height: 30,
          borderRadius: 15,
        }}
      />

      <View className="flex-row justify-between items-center">
        <Text className="w-[80%] text-defaultText">
          Show Profiles Further Away If I Run Out Of Matches.
        </Text>
        <View>
          {/* <Switch value={isEnabled} onValueChange={setIsEnabled} /> */}
          <Switch
            value={isEnabled}
            onValueChange={
              () => {
                setFinalFilterData((prevState: any) => ({
                  ...prevState,
                  exceedDistance: !isEnabled
                }));
                setIsEnabled(!isEnabled);
              }
            }
          />
        </View>
      </View>
    </View>
  );
};

export default MaxDistance;
