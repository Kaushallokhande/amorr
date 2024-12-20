import {View, Text, ImageBackground, StyleSheet} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import React from 'react';

export default function BlurredImagePlaceholder({uri}: any) {
  return (
    <ImageBackground source={{uri: uri}} style={{width: '100%', height: '100%'}}>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={10}
      />
    </ImageBackground>
  );
}
