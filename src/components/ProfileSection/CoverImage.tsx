import React from 'react';
import {Image, View} from 'react-native';
import Female from '../../../assets/Female.png';
import AyushProfile from '../../../assets/AyushProfile.png';
import Svg, {Path} from 'react-native-svg';

export default function ({coverImage, ProfileImage}) {
  return (
    <View className="relative  h-80 w-full">
      <Image className="w-full h-full" source={AyushProfile} />
      <Svg
        height="80"
        width="100%"
        viewBox="0 0 1440 320"
        className="absolute bottom-0">
        <Path
          fill="#D9D9D9"
          d="M0,224 C480,10 720,600 960,224 C1200,300 1440,32 1440,10 L1440,320 L0,320 Z"
        />
      </Svg>
      <View className="absolute bottom-[-60] left-[30%] transform -translate-x-[50%]">
        <Image
          className="h-36 w-36  rounded-full border-4 border-white"
          source={Female}
        />
      </View>
    </View>
  );
}
