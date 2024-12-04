// Main.js
import { View, Text, TouchableOpacity, Switch } from 'react-native';
import React, { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Main({ navigation }: any) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleSwitch = () => setIsDarkMode(previousState => !previousState);

  const options = [
    { name: 'Notification' },
    { name: 'Dark Mode' },
    { name: 'Rate App' },
    { name: 'Share App' },
    { name: 'Privacy Policy', navigateTo: 'PrivacyPolicy' },
    { name: 'Terms and Conditions', navigateTo: 'TermsAndConditions' },
    { name: 'Cookies Policy', navigateTo: 'Cookies' },
    { name: 'Contact' },
    { name: 'Feedback' },
  ];

  const handleLogout = () => {
    AsyncStorage.setItem('userData', "nan");
    AsyncStorage.clear();
    navigation.replace('SplashScreen');
  }

  return (
    <ScrollView>
      {/* Header */}
      <View className="bg-white">
        <View className="flex-row items-center space-x-4 m-3 mt-4 mb-1 pt-6">
          <TouchableOpacity className=" " onPress={() => navigation.goBack()}>
            <Icon name="chevron-left" color={'#3B3535'} size={45} />
          </TouchableOpacity>
          <Text className="text-black text-3xl">Settings</Text>
        </View>
      </View>

      {/* Options */}
      <View className="m-2 space-y-4 p-5">
        {/* Dark Mode with Switch */}
        {/* <View className="flex-row justify-between items-center p-3 rounded">
          <Text className="text-black text-2xl">Dark Mode</Text>
          <Switch
            trackColor={{ false: "#C2C2C2", true: "#81b0ff" }}
            thumbColor={isDarkMode ? "#f5dd4b" : "#f4f3f4"}
            onValueChange={toggleSwitch}
            value={isDarkMode}
          />
        </View> */}

        {/* Other Options */}
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setSelectedOption(option.name);
              if (option.navigateTo) {
                navigation.navigate(option.navigateTo);
              }
            }}
            className={`p-3 rounded ${selectedOption === option.name ? 'bg-[#EDEEF3]' : ''
              }`}>
            {index != 1 && (
              <Text className="text-black text-xl">{option.name}</Text>
            )}
            {index == 1 && (
              <View className="flex flex-row justify-between">
                <Text className="text-black text-xl">{option.name}</Text>
                <Switch
                  trackColor={{ false: '#C2C2C2', true: '#81b0ff' }}
                  thumbColor={isDarkMode ? '#f5dd4b' : '#f4f3f4'}
                  onValueChange={toggleSwitch}
                  value={isDarkMode}
                />
              </View>
            )}
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          onPress={() => {
            handleLogout();
          }}
          className={`p-3 rounded`}>
          <View className="flex flex-row justify-between">
            <Text className="text-black text-xl">Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
