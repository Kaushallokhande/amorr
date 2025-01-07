import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import BottomModal from '../BottomModal';

const PrefferedLanguage = ({ finalFilterdata, setFinalFilterData }) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(finalFilterdata?.language || null); // initialize it with default language selected

  const languages = [
    'English',
    'Spanish',
    'French',
    'German',
    'Italian',
    'Portuguese',
    'Chinese',
    'Japanese',
    'Hindi',
    'Arabic',
  ];
  console.log(finalFilterdata);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleLanguageSelect = language => {
    setSelectedLanguage(language);
    setFinalFilterData(prevdata => ({
      ...prevdata,
      language: language,
    }));
    toggleModal(); // Close the modal after selection
  };

  return (
    <View>
      {/* Preferred Language */}
      <View className="mb-4">
        <Text
            style={{ marginBottom: hp('1%'), marginTop: hp('0.5%'), fontSize: rf(1.8) }}
            className="text-defaultText font-bold">
          What's The Language Of Love For You?
        </Text>
        <TouchableOpacity
          onPress={toggleModal}
          className="bg-white p-3 rounded-2xl flex flex-row justify-between border border-[#CACACA]">
          <Text
            style={{ fontSize: rf(1.8) }}
            className="text-defaultText justify-center mt-1 font-bold">
            {selectedLanguage ? selectedLanguage : 'Preferred Language'}
          </Text>
          <Icon name="chevron-right" color="black" size={30} />
        </TouchableOpacity>
      </View>

      { isModalVisible && 
        <BottomModal
          finalData={selectedLanguage}
          setFinalData={setSelectedLanguage}
          sliderContent={languages}
          setStatus={() => setModalVisible(false)}
          choice='single'
        />}

      {/* Language Selection Modal */}
      {/* <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={toggleModal}>
        <View className="flex-1 justify-center items-center bg-[#00000070] bg-opacity-50">
          <View className="bg-white p-4 rounded-3xl w-80">
            <Text className="text-lg text-center mb-4">Select Your Language</Text>
            <FlatList
              data={languages}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleLanguageSelect(item)}
                  className="p-3 border-b border-gray-200">
                  <Text className="text-base text-gray-800">{item}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item, index) => index.toString()}
            />
            <TouchableOpacity
              className="p-4"
              onPress={toggleModal}>
              <Text className="text-center text-red-500">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal> */}
    </View>
  );
};

export default PrefferedLanguage;
