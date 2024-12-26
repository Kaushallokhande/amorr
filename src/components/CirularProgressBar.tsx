import React from 'react';
import { View, Text, Image } from 'react-native';
import Svg, { Circle, Defs, Stop, LinearGradient } from 'react-native-svg';
import GradientBackground from './GradientBackground';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import testImage from '../../assets/AyushProfile.png';
export default function CircularProgressBar({width, progress, ProfileImage}) {
  const radius = (width - 10) / 2; // Adjust to fit the image size, 10 for strokeWidth
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View
      style={{width: width, height: width, marginTop: -hp('15%'), zIndex: 2}}>
      {/* SVG for Progress Circle */}
      <Svg
        height={width}
        width={width}
        viewBox={`0 0 ${width} ${width}`}
        style={{ position: 'absolute' }}>
        {/* Background Circle */}
        <Defs>
          <LinearGradient
            id="progressGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%">
            <Stop offset="0%" stopColor="#994ECC" />
            <Stop offset="100%" stopColor="#5108C4" />
          </LinearGradient>
        </Defs>
        <Circle cx={width / 2} cy={width / 2} strokeWidth="10" fill="none" />
        {/* Progress Circle */}
        <Circle
          cx={width / 2}
          cy={width / 2}
          r={radius - 2}
          stroke="url(#progressGradient)" // Progress color
          strokeWidth="7"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          transform={`rotate(90 ${width / 2} ${width / 2})`}
        />
      </Svg>
      {/* Profile Image */}
      <Image
        className="relative object-cover"
        // source={{uri: ProfileImage}}
        source={testImage}
        style={{
          width: width - 20, // Adjust based on the strokeWidth
          height: width - 20,
          borderRadius: (width - 20) / 2,
          position: 'relative',
          top: 10,
          left: 10,
        }}
      />
      <GradientBackground className="px-2 py-1 bg-gradient-purple mx-auto -translate-y-3 rounded-xl">
        <Text
            style={{ fontSize: rf(1.7) }}
            className="text-white text-center p-1 ">
          {progress}% Completed
        </Text>
      </GradientBackground>
    </View>
  );
}
