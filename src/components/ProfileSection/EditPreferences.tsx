import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { Button } from 'react-native-paper';
import EditPersonalInfo from './EditPersonalInfo';
import PhotoPicker from './PhotoPicker';
import BottomToUpSlider from './BottomToUpSlider';
import EditPrompts from './EditPrompts';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const EditPreferences = ({ }) => {
  const [preferences, setPreferences] = useState({
    gender: 'Male',
    lookingFor: 'Female',
    relationshipType: 'Situationship',
    ageRange: '25-30',
  });
  const [isEditing, setIsEditing] = useState({
    gender: false,
    lookingFor: false,
    relationshipType: false,
    ageRange: false,
  });
  const [lifeStyle, setLifeStyle] = useState({
    smoke: 'yes',
    Religion: 'Hindu',
    Pet: 'dog',
    Alcohol: 'Yes',
    Exercise: 'Yes',
    Wheather: 'Winter',
  });
  const [interests, setInterests] = useState([
    'Gaming',
    'Basketball',
    'Singing',
  ]);
  const [newInterest, setNewInterest] = useState(''); // New interest to be added
  const [languages, setLanguages] = useState(['English', 'Hindi']); // State for languages
  const [newLanguage, setNewLanguage] = useState(''); // New language to be added
  const [isLifeStyleEditing, setIsLifeStyleEditing] = useState({
    smoke: false,
    Religion: false,
    Pet: false,
    Alcohol: false,
    Exercise: false,
    Wheather: false,
  });
  const toggleEditing = field => {
    setIsEditing(prev => ({
      ...prev,
      [field]: !prev[field],
    }));
    setIsLifeStyleEditing(prev => ({
      ...prev,
      [field]: !prev[field],
    }));
  };
  const handleChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value,
    }));
    setIsEditing(prev => ({
      ...prev,
      [field]: false,
    }));
    setLifeStyle(prev => ({
      ...prev,
      [field]: value,
    }));
    setIsLifeStyleEditing(prev => ({
      ...prev,
      [field]: false,
    }));
  };
  // Function to add a new interest
  const handleAddInterest = () => {
    if (newInterest.trim()) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest(''); // Clear input field after adding
    }
  };

  // Function to remove an interest
  const handleRemoveInterest = interestToRemove => {
    setInterests(interests.filter(interest => interest !== interestToRemove));
  };

  const handleAddLanguage = () => {
    if (newLanguage.trim()) {
      setLanguages([...languages, newLanguage.trim()]);
      setNewLanguage(''); // Clear input field after adding
    }
  };
  const handleRemoveLanguage = languageToRemove => {
    setLanguages(languages.filter(language => language !== languageToRemove));
  };
  //state for changing personal info
  const [personalInfo, setPersonalInfo] = useState({
    name: 'Ayush Awasthi',
    age: '20',
    location: 'Lucknow, Uttar Pradesh',
    bio: "Hey, I'm Ayush, Just Another Soul Wandering Through The Labyrinth Of Dating Apps...",
    height: '178',
    birthday: '8 Oct, 2005',
    education: 'Higher Education',
  });
  //Arrays of lifestyles
  const lifestyle = {
    "Do you smoke?": ['Social smoker', 'Smoker when drinking', 'Non-smoker', 'Smoker', 'Trying to quit'],
    "What is your Religion": ['✝️ Christianity', '🕉️ Hinduism', '🕌 Islam', '🌟 Prefer not to say', '🚫Atheist', '🌍 Other'],
    "Do You Own a Pet": ['🐱 Yes, Cats', '🐶 Yes, Dogs', '🐰 Yes, Other', '🐢 Yes, Exotic Pets', '🐾 Yes, Both', '❌ No'],
    "Do You Drink Alcohol": ['Never', 'Occasionally', 'Socially', 'Frequently', 'Prefer not to say'],
    "How Often do you exercise Or Go To Gym": ['Everyday', 'Often', 'Sometimes', 'Never'],
    "Your ": ['Summer', 'Winter', 'Rainy'],
  };
  const preferenceSelection = {
    Gender: ['Male', 'Female'],
    "Looking For": ['Male', 'Female'],
    "Relationship Type": ['Life long partner', 'Long Term Relationship', 'Short Term Relationship', 'Friendship && connection', 'Situationship', 'Something causal'],
    "Age Range": ["18-25", "25-30", "30-35", "35-40", "40-45"],
  }
  return (
    <View>
      <ScrollView className="p-3 px-5 h-full">
        <EditPersonalInfo
          personalInfo={personalInfo}
          setPersonalInfo={setPersonalInfo}
        />
        <ScrollView className=" bg-[#F5E0F7] flex-1 rounded-2xl">
          <View className="w-[100%] mx-auto p-4">
            <Text className="text-defaultText font-bold text-xl p-2">
              Upload your photos:{' '}
            </Text>
            <PhotoPicker />
          </View>
        </ScrollView>
        <EditPrompts />
        <View className="bg-[#F5E0F7] mt-6 rounded-2xl p-5">
          <Text className="text-lg font-semibold text-defaultText font-bold mb-3">
            Preferences:
          </Text>
          {/* Gender Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('gender')}>
            <Text className="text-base text-defaultText">
              What Is Your Gender?
            </Text>
            {isEditing.gender ? (
              <View>
                <Button onPress={() => handleChange('gender', 'Male')}>
                  Male
                </Button>
                <Button onPress={() => handleChange('gender', 'Female')}>
                  Female
                </Button>
                <Button onPress={() => handleChange('gender', 'NonBinary')}>
                  Non-Binary
                </Button>
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {preferences.gender} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>

          {/* Looking For Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('lookingFor')}>
            <Text className="text-base text-defaultText">Looking For?</Text>
            {isEditing.lookingFor ? (
              <View>
                <Button onPress={() => handleChange('lookingFor', 'Male')}>
                  Male
                </Button>

                <Button onPress={() => handleChange('lookingFor', 'Female')}>
                  Female
                </Button>
                <Button onPress={() => handleChange('lookingFor', 'NonBinary')}>
                  Non-Binary
                </Button>
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {preferences.lookingFor}
                <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>

          {/* Relationship Type Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('relationshipType')}>
            <Text className="text-base text-defaultText">Relationship Type?</Text>
            {isEditing.relationshipType ? (
              <View>
                <Button
                  onPress={() => handleChange('relationshipType', 'Casual')}>
                  Casual
                </Button>
                <Button
                  onPress={() => handleChange('relationshipType', 'Serious')}>
                  Serious
                </Button>
                <Button
                  onPress={() =>
                    handleChange('relationshipType', 'Situationship')
                  }>
                  Situationship
                </Button>
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {preferences.relationshipType} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>

          {/* Age Range Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('ageRange')}>
            <Text className="text-base text-defaultText">
              Preferred Age Range
            </Text>
            {isEditing.ageRange ? (
              <View>
                <Button onPress={() => handleChange('ageRange', '18-24')}>
                  18-24
                </Button>
                <Button onPress={() => handleChange('ageRange', '25-30')}>
                  25-30
                </Button>
                <Button onPress={() => handleChange('ageRange', '30-40')}>
                  30-40
                </Button>
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {preferences.ageRange} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>
        </View>
        <View className="bg-[#F5E0F7] mt-5 rounded-2xl p-5">
          <Text className="text-lg font-semibold text-defaultText font-bold mb-3">
            LifeStyle:
          </Text>

          {/* Gender Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('smoke')}>
            <Text className="text-base text-defaultText">Do you smoke?</Text>
            {isLifeStyleEditing.smoke ? (
              <View>
                <Button onPress={() => handleChange('smoke', 'Yes')}>Yes</Button>
                <Button onPress={() => handleChange('smoke', 'No')}>No</Button>
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {lifeStyle.smoke} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>

          {/* Looking For Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('Religion')}>
            <Text className="text-base text-defaultText">Religion</Text>
            {isLifeStyleEditing.Religion ? (
              <View>
                <Button onPress={() => handleChange('Religion', 'Hindu')}>
                  Hindu
                </Button>
                <Button onPress={() => handleChange('Religion', 'Muslim')}>
                  Muslim
                </Button>
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {lifeStyle.Religion} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>

          {/* Relationship Type Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('Pet')}>
            <Text className="text-base text-defaultText">Pet</Text>
            {isLifeStyleEditing.Pet ? (
              <View>
                <Button onPress={() => handleChange('Pet', 'Dog')}>Dog</Button>
                <Button onPress={() => handleChange('Pet', 'Cat')}>Cat</Button>
                {/* <Button onPress={() => handleChange('relationshipType', 'Situationship')}>Situationship</Button> */}
              </View>
            ) : (
              <Text className="text-base text-gray-500">{lifeStyle.Pet} <Icon name="chevron-right" size={20} /></Text>
            )}
          </TouchableOpacity>

          {/* Age Range Section */}
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('Alcohol')}>
            <Text className="text-base text-defaultText">Alcohol</Text>
            {isLifeStyleEditing.Alcohol ? (
              <View>
                <Button onPress={() => handleChange('Alcohol', 'Yes')}>
                  Yes
                </Button>
                <Button onPress={() => handleChange('Alcohol', 'No')}>No</Button>
                {/* <Button onPress={() => handleChange('Alochol', '30-40')}>30-40</Button> */}
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {lifeStyle.Alcohol} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('Exercise')}>
            <Text className="text-base text-defaultText">Exercise</Text>
            {isLifeStyleEditing.Exercise ? (
              <View>
                <Button onPress={() => handleChange('Excercise', 'Yes')}>
                  Yes
                </Button>
                <Button onPress={() => handleChange('Exercise', 'No')}>No</Button>
                {/* <Button onPress={() => handleChange('Alochol', '30-40')}>30-40</Button> */}
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {lifeStyle.Exercise} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-row justify-between p-3 bg-white rounded-lg mb-4"
            onPress={() => toggleEditing('Wheather')}>
            <Text className="text-base text-defaultText">Wheather</Text>
            {isLifeStyleEditing.Wheather ? (
              <View>
                <Button onPress={() => handleChange('Wheather', 'Winter')}>
                  Winter
                </Button>
                <Button onPress={() => handleChange('Wheather', 'Summer')}>
                  Summer
                </Button>
                <Button onPress={() => handleChange('Wheather', 'Rainy')}>
                  Rainy
                </Button>
                {/* <Button onPress={() => handleChange('Alochol', '30-40')}>30-40</Button> */}
              </View>
            ) : (
              <Text className="text-base text-gray-500">
                {lifeStyle.Wheather} <Icon name="chevron-right" size={20} />
              </Text>
            )}
          </TouchableOpacity>
        </View>
        <View className="bg-[#F5E0F7] mt-5 rounded-2xl p-5">
          <Text className="text-lg font-semibold text-defaultText font-bold mb-3">
            Interests:
          </Text>

          {/* List of interests */}
          <View className="flex-row flex-wrap">
            {interests.map((interest, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemoveInterest(interest)}
                className=" p-1 m-1 bg-white rounded-lg">
                <Text className=" text-gray-500">{interest} ✖️</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Input for adding new interests */}
          <View className="flex-row justify-between items-center mt-4">
            <TextInput
              value={newInterest}
              onChangeText={setNewInterest}
              placeholder="Add a new interest"
              placeholderTextColor={'gray'}
              className="border text-defaultText rounded-lg p-2 flex-grow mr-2"
            />
            <Button mode="contained" onPress={handleAddInterest}>
              Add
            </Button>
          </View>
        </View>
        <View className="bg-[#F5E0F7] mt-4 p-5 mb-9 rounded-lg">
          <Text className="text-lg  text-defaultText font-bold mb-3">
            Languages:
          </Text>

          {/* List of languages */}
          <View className="flex-row flex-wrap">
            {languages.map((language, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemoveLanguage(language)}
                className="m-1 p-1 bg-white rounded-lg">
                <Text className="text-gray-500">{language} ✖️</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Input for adding new languages */}
          <View className="flex-row justify-between items-center mt-4">
            <TextInput
              value={newLanguage}
              onChangeText={setNewLanguage}
              placeholder="Add a new language"
              placeholderTextColor={'gray'}
              className="border text-defaultText rounded-lg p-2 flex-grow mr-2"
            />
            <Button mode="contained" onPress={handleAddLanguage}>
              Add
            </Button>
          </View>
        </View>
      </ScrollView>
      {/* {status &&  <BottomToUpSlider setStatus={setStatus}/>} */}
    </View>
  );
};

export default EditPreferences;







// COMMENTS BY AYUSH
// Many things are not same as in UI, look into them all the paddings, radiuses, text colors, bg,  etc.