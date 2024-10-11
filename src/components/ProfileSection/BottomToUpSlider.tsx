

import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Pressable,
} from 'react-native';
//import { AnimatedView } from 'react-native-reanimated/lib/typescript/component/View';
const BottomToUpSlider = ({setStatus}) => {
  // const[status,setStatus]=React.useState(false);
  const slide = React.useRef(new Animated.Value(300)).current;
  const slideup = () => {
    Animated.timing(slide, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };
  const slideDown = () => {
    Animated.timing(slide, {
      toValue: 300,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };
  const closeModel = () => {
    slideDown();
    setTimeout(() => {
      setStatus(false);
    }, 800);
    //setStatus(false);
  };

  React.useEffect(() => {
    slideup();
  }, []);
  return (
    <Pressable onPress={closeModel} style={styles.backdrop}>
      <Pressable  style={{width:'100%',height:'40%'}}>
        <Animated.View
          style={[styles.bottomsheet, {transform: [{translateY: slide}]}]}
          className="px-4 py-5">
          <Text className="text-defaultText font-bold">Login /Signup</Text>
        </Animated.View>
      </Pressable>
    </Pressable>
  );
};
export default BottomToUpSlider;

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    flex: 1,
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  bottomsheet: {
    width: '100%',
    height: '100%',
    backgroundColor: 'white',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
});
