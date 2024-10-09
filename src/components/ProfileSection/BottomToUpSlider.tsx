import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  button,
} from 'react-native';
import {Button} from 'react-native-paper';

// Get device height for animation
const {height: deviceHeight} = Dimensions.get('window');

interface SlideUpComponentProps {
  width: string; // This will be controlled by props
}

const BottomToUpSlider: React.FC<SlideUpComponentProps> = ({width}) => {
  const [isVisible, setIsVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(deviceHeight)).current;

  // Show the slide-up component
  const showSlideUpComponent = () => {
    setIsVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0, // Bring the component up to the view
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Hide the slide-up component
  const hideSlideUpComponent = () => {
    Animated.timing(slideAnim, {
      toValue: deviceHeight, // Slide the component back down
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsVisible(false)); // Set isVisible to false after the animation
  };

  return (
    <View className="flex-1 bg-gray-100">
      {/* Button to show the sliding component */}
      <Button onPress={hideSlideUpComponent}> click me</Button>
      <TouchableOpacity
        onPress={showSlideUpComponent}
        className="m-4 p-4 bg-blue-500 rounded-lg">
        <Text className="text-black text-center">Show Component</Text>
      </TouchableOpacity>

      {/* Overlay when component is visible */}
      {isVisible && (
        <TouchableWithoutFeedback onPress={hideSlideUpComponent}>
          <View className="flex-1 absolute inset-0">
            <View className="absolute inset-0 bg-black opacity-40" />
          </View>
        </TouchableWithoutFeedback>
      )}

      {/* Sliding component */}
      {isVisible && (
        <Animated.View
          style={{
            transform: [{translateY: slideAnim}],
            height: '60%',
            width: width || '100%', // Width controlled by props
          }}
          className="absolute bottom-0 bg-white p-4 rounded-t-lg">
          <Text className="text-center text-xl text-gray-700">
            Slide-up component
          </Text>
        </Animated.View>
      )}
    </View>
  );
};

export default BottomToUpSlider;
