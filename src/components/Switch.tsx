import React, {useState} from 'react';
import {TouchableOpacity, View, Animated, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

<<<<<<< HEAD
export default function CustomSwitch({value, onValueChange}: any) {
=======
export default function CustomSwitch({ value, onValueChange }: any) {
>>>>>>> 4131fc4ba1b7deeb816630d382f9236d0f9263e7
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
    outputRange: [0, 15],
  });

  return (
    <TouchableOpacity onPress={toggleSwitch} activeOpacity={0.8}>
      {/* Add gradient border */}
      <LinearGradient
        colors={['#994ECC', '#5108C4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientBorder}>
<<<<<<< HEAD
=======

>>>>>>> 4131fc4ba1b7deeb816630d382f9236d0f9263e7
        <View style={styles.switchContainer}>
          <Animated.View
            style={[
              styles.switchKnobContainer,
              { transform: [{ translateX: switchTranslate }] },
            ]}>
<<<<<<< HEAD
=======

>>>>>>> 4131fc4ba1b7deeb816630d382f9236d0f9263e7
            <LinearGradient
              colors={['#994ECC', '#5108C4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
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
    width: 40,
    height: 20,
    borderRadius: 20,
    padding: 2,
  },
  switchContainer: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  switchKnobContainer: {
    width: 20,
    height: 15,
    borderRadius: 20,
    overflow: 'hidden',
  },
  switchKnob: {
    flex: 1,
    borderRadius: 20,
  },
});
