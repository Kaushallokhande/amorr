import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
const InterestedIn = ({finalFilterdata, setFinalFilterData}:any) => {
  const {preferredGender} = finalFilterdata||{};
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelection = (gender: any) => {
    setFinalFilterData((prevState: any) => ({
      ...prevState,
      preferredGender: gender,
    }));
    setModalVisible(false);
  };

  return (
    <View className="mb-4 mt-3">
      <Text
        style={{ marginBottom: hp('1%'), marginTop: hp('0.5%'), fontSize: rf(1.8) }}
        className="text-defaultText font-bold">Who's Your Vibe?</Text>
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        className="border p-3 rounded-2xl bg-white border border-[#CACACA]">
        <Text
            style={{ fontSize: rf(1.8) }}
            className="text-black font-bold mb-1">Interested In</Text>
        <View className="flex flex-row justify-between items-center">
          <Text
            style={{ fontSize: rf(1.8) }}
            className="text-defaultText font-bold text-gray-500">{preferredGender}</Text>
          <Icon name="chevron-right" color="black" size={25} />
        </View>
      </TouchableOpacity>

      {/* Modal for Gender Selection */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <View
          className="flex-1 justify-center items-center bg-[#00000070] bg-opacity-50">
          <View className="w-[80%] bg-white p-6 rounded-3xl">
            <Text className="text-lg text-center mb-4">Select Gender</Text>

            {/* Options */}
            <TouchableOpacity
              className="p-4 border-b border-gray-200"
              onPress={() => handleSelection('f')}>
              <Text className="text-center text-defaultText">Female</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="p-4 border-b border-gray-200"
              onPress={() => handleSelection('m')}>
              <Text className="text-center text-defaultText">Male</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="p-4 border-b border-gray-200"
              onPress={() => handleSelection('o')}>
              <Text className="text-center text-defaultText">Non-Binary</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="p-4"
              onPress={() => setModalVisible(false)}>
              <Text className="text-center text-red-500">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default InterestedIn;
