import React, { useEffect, useRef } from 'react';
import { View, Animated, Text, ScrollView } from 'react-native';
import { NavigationAction } from '@react-navigation/native';
import splash1 from '../../../assets/splash1.png';
import splash2 from '../../../assets/splash2.png';
import splash3 from '../../../assets/splash3.png';
import splash4 from '../../../assets/splash4.png';
import AuthButton from '../../components/AuthButton';

const SplashScreen = () => {
  const animatedValues = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0)
  ]).current;

  useEffect(() => {
    const animations = animatedValues.map((animatedValue, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(animatedValue, {
            toValue: index % 2 === 0 ? -40 : 40, 
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      )
    );

    Animated.stagger(300, animations).start();
  }, []);

  return (
    <ScrollView className="flex-1">
      <View className="flex ml-5 mr-5 justify-around flex-row">
        {[splash4, splash3, splash2, splash1].map((imageSource, index) => (
          <Animated.Image
            key={index}
            source={imageSource}
            className="m-3 mt-0"
            style={{ transform: [{ translateY: animatedValues[index] }] }}
          />
        ))}
      </View>
      <View className="m-8 mt-20">
        <Text className="text-defaultText text-4xl font-bold">Embrace</Text>
        <Text className="text-defaultText text-4xl font-bold">fresh romance</Text>
        <Text className="text-defaultText text-4xl font-bold">bloom.</Text>
        <Text className="text-[#05050599] w-[90%]">
          Weaving timeless romance into every meeting, embracing love's journey
          with a modern flair.
        </Text>
      </View>
      <View className="m-5">
        <AuthButton btnLabel={'Get Started'} navTo='Login' />
      </View>
    </ScrollView>
  );
};

export default SplashScreen;
