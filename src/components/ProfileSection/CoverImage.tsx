<<<<<<< HEAD
import React, {useState} from 'react';
import {Image, View, TouchableOpacity, Alert} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import Svg, {Path, Defs, LinearGradient, Stop} from 'react-native-svg';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image

export default function ({finalData, setFinalData}: any) {
  const {coverPic} = finalData;
=======
import React, { useState } from 'react';
import { Image, View, TouchableOpacity, Alert } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image

export default function ({ coverImage, setCoverImage }) {
  // const [selectedImage, setSelectedImage] = useState(AyushProfile); // Initialize with default profile image

  // Function to handle image picking
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
  const handleImagePick = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 300,
      maxHeight: 300,
      quality: 1,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        Alert.alert('Image selection was cancelled.');
      } else if (response.error) {
        Alert.alert('Error selecting image:', response.error);
      } else {
<<<<<<< HEAD
        const {uri} = response.assets[0]; // Get the image URI
        setFinalData({...finalData, coverPic: uri}); // Update the selected image
=======
        const { uri } = response.assets[0]; // Get the image URI
        setCoverImage({ uri }); // Update the selected image
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
      }
    });
  };

  return (
    <View className="relative h-80 w-[100vw]">
      {/* Cover Image */}
<<<<<<< HEAD
      <TouchableOpacity className="" onPress={handleImagePick}>
        <Image className="w-full rounded-t-2xl h-full" source={coverPic} />
=======
      <TouchableOpacity className="">
        <Image className="w-full rounded-t-2xl h-full" source={coverImage} />
>>>>>>> ef63ae3d3f72cc28f6ec4f15d3b9d513a11652a8
      </TouchableOpacity>
      {/* SVG Wave */}
      <Svg
        height="100"
        width="100%"
        viewBox="0 0 1440 200"
        className="absolute bottom-0">
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="100%" stopColor="#F7F5FA" stopOpacity="1" />
            <Stop offset="100%" stopColor="#FAF4FD" stopOpacity="1" />
            <Stop offset="100%" stopColor="#EFCDFF" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Path
          fill="url(#gradient)"
          d="M0,224 C480,10 720,600 960,224 C1200,300 1440,32 1440,10 L1440,320 L0,320 Z"
        />
      </Svg>
    </View>
  );
}

//<View className="relative  h-80 w-full">
//   <Image className="w-full h-full" source={AyushProfile} />
//   <Svg
//     height="80"
//     width="100%"
//     viewBox="0 0 1440 320"
//     className="absolute bottom-0">
//     <Path
//       fill="#F7F5FA"
//       d="M0,224 C480,10 720,600 960,224 C1200,300 1440,32 1440,10 L1440,320 L0,320 Z"
//     />
//   </Svg>

//   <View className="absolute bottom-[-60] left-[30%] transform -translate-x-[50%]">
//   </View>
// </View>

// COMMENTS BY AYUSH
// Color of the svg is not matching the bg of the page.. check and match it...
// I have fixed the width of the svg wave.
