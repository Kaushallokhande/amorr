import React, {useState} from 'react';
import {Image, View, TouchableOpacity, Alert} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import Svg, {Path} from 'react-native-svg';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image

export default function ({coverImage}) {
  const [selectedImage, setSelectedImage] = useState(AyushProfile); // Initialize with default profile image

  // Function to handle image picking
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
        const {uri} = response.assets[0]; // Get the image URI
        setSelectedImage({uri}); // Update the selected image
      }
    });
  };

  return (
    <View className="relative h-80 w-[100vw]">
      {/* Cover Image */}
      <TouchableOpacity onPress={handleImagePick}>
        <Image className="w-full h-full" source={coverImage || selectedImage} />
      </TouchableOpacity>
      {/* SVG Wave */}
      <Svg
        height="100"
        width="100%"
        viewBox="0 0 1440 300"
        className="absolute bottom-0">
        <Path
          fill="#F8F5FB"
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