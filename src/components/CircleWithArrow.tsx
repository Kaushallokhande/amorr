import React from 'react';
import { View, Text, TouchableOpacity } from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';

const CircleWithArrow = ({ radius, arrowSize, backgroundColor, arrowColor, navigateTo }) => {
    const navigation = useNavigation();
    const navigationSupport = () => {
        if(navigateTo!=null)
        navigation.navigate(navigateTo)
    };
  return (
    <TouchableOpacity
          onPress={navigationSupport}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: radius * 2, // Dynamic height based on radius
            width: radius * 2, // Dynamic width based on radius
            borderRadius: radius, // Rounded circle using radius
            backgroundColor: backgroundColor || 'white', // Default to white if not passed
          }}
        >
          <Icon
            name="arrow-right"
            size={arrowSize || 30} // Default size to 30 if not passed
            color={arrowColor || 'black'} // Default color to black if not passed
          />
        </View>
    </TouchableOpacity>
  );
};

export default CircleWithArrow;
