import React from 'react';
import {View, Image} from 'react-native';


export default function ProfilePhoto({width, ProfileImage}) {
  return (
    <View style={{position: 'absolute', width: width, height: width}} className=" bottom-[-70] left-[25%] transform -translate-x-[50%]">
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
