import React, { useState,useEffect } from 'react';
import { Image, View, TouchableOpacity, Alert } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import AyushProfile from '../../../assets/AyushProfile.png'; // Default profile image
import { useNavigation } from '@react-navigation/native';

export default function ({coverImage,editable, finalData, setFinalData}: any) {
  const navigation = useNavigation();
  const [coverPic, setCoverPic] = useState();
  useEffect(() => {
    if (finalData?.coverPic) {
      setCoverPic(finalData.coverPic);
    }
  }, [finalData?.coverPic]);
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
        setFinalData({...finalData, coverPic: uri}); // Update the selected image
      }
    });
  };

  return (
    <View className="h-80 w-[100vw]">
      {/* Cover Image */}
      <TouchableOpacity className="" onPress={coverImage === "" ? handleImagePick : null}>
        <Image className={`w-full ${ navigation.getState()?.routes[navigation.getState()?.routes.length - 1]?.name === "OtherProfile" ? "rounded-none" : "rounded-t-2xl"} h-full`} source={coverImage === "" ? coverPic : coverImage || AyushProfile} />
      </TouchableOpacity>
     {/* SVG Wave */}
      <Svg
        height="100"
        width="100%"
        viewBox="0 0 1440 200"
        className="absolute bottom-0">
        <Defs>
          <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="100%" stopColor="#fff" stopOpacity="1" />
            <Stop offset="100%" stopColor="#fff" stopOpacity="1" />
            <Stop offset="100%" stopColor="#fff" stopOpacity="1" />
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
