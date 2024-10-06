import React from 'react';
import {View, Image} from 'react-native';
import Svg, {Circle} from 'react-native-svg';

export default function CircularProgressBar({width, progress, ProfileImage}) {
  const radius = (width - 10) / 2; // Adjust to fit the image size, 10 for strokeWidth
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={{position: 'absolute', width: width, height: width}} className=" bottom-[-40] left-[30%] transform -translate-x-[50%]">
      {/* SVG for Progress Circle */}
      <Svg height={width} width={width} viewBox={`0 0 ${width} ${width}`} style={{position: 'absolute'}}>
        {/* Background Circle */}
        <Circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          stroke="#e6e6e6"
          strokeWidth="10"
          fill="none"
        />
        {/* Progress Circle */}
        <Circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          stroke="#4caf50" // Progress color
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
      {/* Profile Image */}
      <Image
      className="relative"
        source={ProfileImage}
        style={{
          width: width - 20, // Adjust based on the strokeWidth
          height: width - 20,
          borderRadius: (width - 20) / 2,
          borderWidth: 4,
          borderColor: 'white',
          position: 'relative',
          top: 10,
          left: 10,
        }}
      />
    </View>
  );
}
