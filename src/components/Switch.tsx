import React, { useState } from 'react';
import { TouchableOpacity, View, Animated, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function CustomSwitch({value, onValueChange}:any ) {
  const [switchAnim] = useState(new Animated.Value(value ? 1 : 0));

  const toggleSwitch = () => {
    Animated.timing(switchAnim, {
      toValue: value ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    }).start();

    onValueChange(!value);
  };

  const switchTranslate = switchAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 15], // Adjust the output range based on the size of your switch
  });

  return (
    <TouchableOpacity onPress={toggleSwitch} activeOpacity={0.8}>
      {/* Add gradient border */}
      <LinearGradient
        colors={['#994ECC', '#5108C4']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={styles.gradientBorder}>
        {/* Inner switch container with white background */}
        <View style={styles.switchContainer}>
          <Animated.View
            style={[
              styles.switchKnobContainer,
              {transform: [{translateX: switchTranslate}]},
            ]}>
            {/* Apply gradient to the knob */}
            <LinearGradient
              colors={['#994ECC', '#5108C4']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.switchKnob}
            />
          </Animated.View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradientBorder: {
    width: 40, // Adjust the width of the border container
    height: 20, // Adjust the height of the border container
    borderRadius: 20,
    padding: 2, // Space between the gradient border and the inner white container
  },
  switchContainer: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: '#fff', // White background inside the border
    justifyContent: 'center',
  },
  switchKnobContainer: {
    width: 20, // Adjust the knob size
    height: 15,
    borderRadius: 20,
    overflow: 'hidden', // Ensure the gradient stays within the circle
  },
  switchKnob: {
    flex: 1, // Takes up the entire knob container
    borderRadius: 20,
  },
});
