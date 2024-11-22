import React, {useState} from 'react';
import {View, Text, Modal, TouchableOpacity, FlatList} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const PrefferedLanguage = ({finalFilterdata, setFinalFilterData}) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(null);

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

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const handleLanguageSelect = language => {
    setFinalFilterData(prevdata => ({
      ...prevdata,
      language: language,
    }));
    toggleModal(); // Close the modal after selection
  };

  return (
    <View className="p-1">
      {/* Preferred Language */}
      <View className="mb-4">
        <Text className="text-base text-defaultText mb-2">
          What's The Language Of Love For You?
        </Text>
        <TouchableOpacity
          onPress={toggleModal}
          className="bg-[#F5E0F7] p-3 rounded-3xl flex flex-row justify-between border border-[#E9A8F2]">
          <Text className="text-defaultText justify-center mt-1">
            {selectedLanguage ? selectedLanguage : 'Preferred Language'}
          </Text>
          <Icon name="chevron-right" color="black" size={30} />
        </TouchableOpacity>
      </View>

      {/* Language Selection Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={toggleModal}>
        <View className="flex-1 justify-center items-center bg-black bg-opacity-50">
          <View className="bg-white p-4 rounded-3xl w-80">
            <Text className="text-lg font-bold mb-4">Select Your Language</Text>
            <FlatList
              data={languages}
              renderItem={({item}) => (
                <TouchableOpacity
                  onPress={() => handleLanguageSelect(item)}
                  className="p-3 border-b border-[#E9A8F2]">
                  <Text className="text-base text-gray-800">{item}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item, index) => index.toString()}
            />
            <TouchableOpacity
              onPress={toggleModal}
              className="mt-4 py-2 px-6 bg-[#E9A8F2] rounded-full">
              <Text className="text-white text-center">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PrefferedLanguage;
