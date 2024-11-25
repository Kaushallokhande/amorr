import React, {useEffect, useState} from 'react';
import {View, Image, TouchableOpacity, Alert} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import cameraIcon from '../../assets/cameraIcon.png';
import AyushProfile from '../../assets/partner1.jpeg'; // Default profile image

export default function ProfilePhoto({
  width,
  finalData,
  setFinalData,
  editable,
}: any) {
  const [profilePic, setProfilePic] = useState(finalData?.profilePic);
  useEffect(() => {
    if (finalData?.profilePic) {
      setProfilePic(finalData?.profilePic);
    }
  }, [finalData]);

  const [flag, setFlag] = useState(true); // Set the flag to control behavior

  // Function to handle selecting a new profile image
  const handleImagePick = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 300,
      maxHeight: 300,
      quality: 1,
    };
    launchImageLibrary(options, Response => {
      if (Response.didCancel) {
        Alert.alert('Cancelled image selection.');
      } else if (Response.error) {
        Alert.alert('Error picking image:', Response.error);
      } else {
        const uri = Response.assets[0] || AyushProfile; // Get the image URI
        setFinalData({...finalData, profilePic: uri});
        console.log(finalData.profilePic);
      }
    });
  };

  return (
    <View
      style={{
        position: 'absolute',
        width: width,
        height: width,
      }}
      className="bottom-[-70] left-[25%] transform -translate-x-[50%]">
      {editable && (
        <TouchableOpacity
          onPress={handleImagePick}
          style={{
            position: 'absolute',
            top: 10,
            left: '40%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {/* Camera icon */}
          <Image source={cameraIcon} style={{width: 30, height: 30}} />
        </TouchableOpacity>
      )}

      {/* Conditional opacity based on flag */}
      <TouchableOpacity
        onPressIn={flag ? handleImagePick : null}
        activeOpacity={flag ? 0.7 : 1} // Active opacity if clickable
        // style={{ opacity: flag ? 0.5 : 1 }} // Reduced opacity when flag is true
      >
        <Image
          source={profilePic ? profilePic : AyushProfile}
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
      </TouchableOpacity>
    </View>
  );
}
