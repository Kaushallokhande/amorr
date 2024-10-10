import React from 'react';
import { Image, View } from 'react-native';
import Female from '../../../assets/Female.png';
import AyushProfile from '../../../assets/AyushProfile.png';
import Svg, { Circle, Path } from 'react-native-svg';
import ProgressBar from '../ProgressBar';
import CircularProgressBar from '../CirularProgressBar';

export default function ({ coverImage }:any) { //progress for the progressbar


  return (
    <View className="relative h-80 w-full">
      <Image className="w-full h-full" source={AyushProfile} />
      <Svg
        height="80"
        width="100%"
        viewBox="0 0 1440 320"
        className="absolute bottom-0">
        <Path
          fill="#F7F5FA"
          d="M0,224 C480,10 720,600 960,224 C1200,300 1440,32 1440,10 L1440,320 L0,320 Z"
        />
      </Svg>

      <View className="absolute bottom-[-60] left-[30%] transform -translate-x-[50%]">
        {/* <Svg height="150" width="150" viewBox="0 0 150 150" className="absolute"/>
       <Circle cx="75" cy="75" r={radius} stroke="#e6e6e6" strokeWidth="10" fill="none"/>
       <ProgressBar progress={progress}/>
       <Circle cx="75" cy="75" r={radius} stroke="#4caf50" strokeWidth="10" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap='round' fill="none"/> */}
        {/* <CircularProgressBar width="100" progress={30} ProfileImage={ProfileImage} /> */}
        {/* <Image
          className="h-36 w-36 relative  rounded-full border-4 border-white"
          source={Female}
        /> */}
      </View>
    </View>
  );
}


// COMMENTS FROM AYUSH
// The svg should be covering the full screen width