import React from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Progressbar} from 'react-native-paper';

export default function ProgressBar({progress}) {
  return (
    <View>
      <LinearGradient
        colors={['#994ECC', '#5108C4']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={{flex: 1}}>
        <ProgressBar
          progress={20}
          className="h-3"
        />
      </LinearGradient>
    </View>
  );
}
