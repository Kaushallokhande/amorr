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
import {useNavigation} from '@react-navigation/native';
import PhotoPicker from './PhotoPicker';
import EditPrompts from './EditPrompts';
<<<<<<< HEAD
import MultipleInterests from '../../screens/auth/register/MultipleInterests';
// Reusable Option Selector Component
// const OptionSelector = ({ label, value, options, isEditing, toggleEditing, handleChange, field }) => (
//   <TouchableOpacity className="flex-row justify-between p-3 bg-white rounded-lg mb-4" onPress={() => toggleEditing(field)}>
//     <Text className="text-base text-defaultText">{label}</Text>
//     {isEditing ? (
//       <View>
//         {options.map(option => (
//           <Button key={option} onPress={() => handleChange(field, option)}>
//             {option}
//           </Button>
//         ))}
//       </View>
//     ) : (
//       <Text className="text-base text-gray-500">{value} ➡️</Text>
//     )}
//   </TouchableOpacity>
// );

const EditPreferences = ({sliderData, setSliderStatus}) => {
  const navigation = useNavigation();
  const [selectedImages, setSelectedImages] = useState([]);
  //const [temp, setTemp] = useState([]);
=======
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const EditPreferences = ({ }) => {
>>>>>>> a7aa19ed85c6da4ffabc350f9943cda9a252c96c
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
    Weather: 'Winter',
  });

  const [isLifeStyleEditing, setIsLifeStyleEditing] = useState({
    smoke: false,
    Religion: false,
    Pet: false,
    Alcohol: false,
    Exercise: false,
    Weather: false,
  });

  const [interests, setInterests] = useState([
    'Gaming',
    'Basketball',
    'Singing',
  ]);
  const [newInterest, setNewInterest] = useState('');
  const [languages, setLanguages] = useState(['English', 'Hindi']);
  const [newLanguage, setNewLanguage] = useState('');

  // const toggleEditing = field => setIsEditing(prev => ({ ...prev, [field]: !prev[field] }));
  // const toggleLifeStyleEditing = field => setIsLifeStyleEditing(prev => ({ ...prev, [field]: !prev[field] }));

  // const handleChange = (field, value) => {
  //   setPreferences(prev => ({ ...prev, [field]: value }));
  //   setIsEditing(prev => ({ ...prev, [field]: false }));
  //   setLifeStyle(prev => ({ ...prev, [field]: value }));
  //   setIsLifeStyleEditing(prev => ({ ...prev, [field]: false }));
  //   setTemp(preferenceOptions[field] || lifeStyleOptions[field]);
  // };
  // console.log("temp array is",temp);
  // const handleAdd = (temp,setState, state, newItem, setNewItem) => {
  //   if (newItem.trim()) {
  //     setState([...state, newItem.trim()]);
  //     setNewItem('');
  //   }
  // };

  const handleRemove = (setState, state, itemToRemove) =>
    setState(state.filter(item => item !== itemToRemove));

  const personalInfo = {
    name: 'Ayush Awasthi',
    age: '20',
    location: 'Lucknow, Uttar Pradesh',
    bio: "Hey, I'm Ayush, Just Another Soul Wandering Through The Labyrinth Of Dating Apps...",
    height: '178',
    birthday: '8 Oct, 2005',
    education: 'Higher Education',
<<<<<<< HEAD
  };

  const preferenceOptions = {
    ' What is your Gender?': ['Male', 'Female'],
    'Looking For': ['Male', 'Female'],
    'Relationship Type?': ['Casual', 'Serious', 'Situationship'],
  };
  const LanguageOptions = {
    "Select your language": ['English', 'Hindi'],
  };

  const lifeStyleOptions = {
    'Do you smoke?': ['Yes', 'No'],
    'What is your Religion': ['Hindu', 'Muslim'],
    'Do you own A Pet': [
      'Dog',
      'Cat',
      'Reptile',
      'Bird',
      'Fish',
      `Don't have but love`,
      'Other',
      'Turtle',
      'Hamster',
      'Rabbit',
      'Pet-free',
      'All the pets',
      'Want a pet',
      'Allergic to pet',
    ],
    'Do you drink Alocol': [
      'Not for me',
      'Sober',
      'Sober',
      'curious',
      'On special occassions',
      'Socially on weekends',
      'Most Nights',
    ],
    'How Often Do you exercise or go to Gym': [
      'Everyday',
      'Often',
      'Sometimes',
      'Never',
    ],
    'Your favourate Wheather': ['Summer', 'Winter', 'Rainy'],
  };
  const handleFieldClick = (field, options) => {
    // Set the temp array with the values from the clicked field
    sliderData(options[field]);
    setSliderStatus(true);

    console.log('Temp Array:', options[field]); // Log to see the changes
  };
  return (
    <View>
      <ScrollView className="p-3 h-full">
        <EditPersonalInfo
          personalInfo={personalInfo}
          setPersonalInfo={() => {}}
        />
        <PhotoPicker selectedImages={selectedImages} setSelectedImages={setSelectedImages} />
        <EditPrompts />

        {/* Preferences Section */}
        <View className="bg-[#F5E0F7] mt-6 rounded-2xl p-5">
          <Text className="text-lg text-defaultText font-bold mb-3">
            Preferences:
          </Text>
          {/* {Object.keys(preferenceOptions).map(key => (
            <OptionSelector
              key={key}
              label={`Select ${key.replace(/([A-Z])/g, ' $1')}`}
              value={preferences[key]}
              options={preferenceOptions[key]}
              isEditing={isEditing[key]}
              toggleEditing={toggleEditing}
              handleChange={handleChange}
              field={key}
            />
          ))} */}
          {Object.keys(preferenceOptions).map(key => (
            <TouchableOpacity
              className="p-2 rounded-lg bg-white m-2"
              key={key}
              onPress={() => handleFieldClick(key, preferenceOptions)}>
              <Text className="  text-defaultText">
                {key.replace(/([A-Z])/g, ' $1')}
              </Text>
            </TouchableOpacity>
          ))}
=======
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
>>>>>>> a7aa19ed85c6da4ffabc350f9943cda9a252c96c
        </View>

        {/* Lifestyle Section */}
        <View className="bg-[#F5E0F7] mt-5 rounded-2xl p-2">
          <Text className="text-lg text-defaultText font-bold mb-3">
            LifeStyle:
          </Text>
          {/* {Object.keys(lifeStyleOptions).map(key => (
            <OptionSelector
              key={key}
              label={`Select ${key.replace(/([A-Z])/g, ' $1')}`}
              value={lifeStyle[key]}
              options={lifeStyleOptions[key]}
              isEditing={isLifeStyleEditing[key]}
              toggleEditing={toggleLifeStyleEditing}
              handleChange={handleChange}
              field={key}
            />
          ))} */}
          {Object.keys(lifeStyleOptions).map(key => (
            <TouchableOpacity
              className="bg-white m-2 p-3 rounded-lg"
              key={key}
              onPress={() => handleFieldClick(key, lifeStyleOptions)}>
              <Text className="text-defaultText">
                {key.replace(/([A-Z])/g, ' $1')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Interests Section */}
        <View className="bg-[#F5E0F7] mt-5 rounded-2xl p-5">
          <Text className="text-lg text-defaultText font-bold mb-3">
            Interests:
          </Text>
          <View className="flex-row flex-wrap">
            {interests.map((interest, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemove(setInterests, interests, interest)}
                className="p-1 m-1 bg-white rounded-lg">
                <Text className="text-gray-500">{interest} ✖️</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View className="flex-row mt-4">
            <TextInput
              value={newInterest}
              onChangeText={setNewInterest}
              placeholderTextColor={'black'}
              placeholder="Add a new interest"
              className="border rounded-lg p-2 flex-grow mr-2"
            />
            <Button
              mode="contained"
              onPress={() => navigation.navigate('MultipleInterests')}>
              Add
            </Button>
          </View>
        </View>

        {/* Languages Section */}
        <View className="bg-[#F5E0F7] mt-5 rounded-2xl p-5 mb-9">
          <Text className="text-lg text-defaultText font-bold mb-3">
            Languages:
          </Text>
          <View className="flex-row flex-wrap">
            {/* {languages.map((language, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleRemove(setLanguages, languages, language)}
                className="p-1 m-1 bg-white rounded-lg">
                <Text className="text-gray-500">{language} ✖️</Text>
              </TouchableOpacity>
            ))} */}
          </View>
         
            {Object.keys(LanguageOptions).map(key => (
              <TouchableOpacity
                className="bg-white m-2 p-3 rounded-lg"
                key={key}
                onPress={() => handleFieldClick(key, LanguageOptions)}>
                <Text className="text-defaultText">
                  {key.replace(/([A-Z])/g, ' $1')}
                </Text>
              </TouchableOpacity>
            ))}
            {/* <Button
              mode="contained"
              onPress={() =>
                handleAdd(setLanguages, languages, newLanguage, setNewLanguage)
              }>
              Add
            </Button> */}
          </View>
        
      </ScrollView>
<<<<<<< HEAD
=======
      {/* {status &&  <BottomToUpSlider setStatus={setStatus}/>} */}
>>>>>>> a7aa19ed85c6da4ffabc350f9943cda9a252c96c
    </View>
  );
};
export default EditPreferences;







// COMMENTS BY AYUSH
// Many things are not same as in UI, look into them all the paddings, radiuses, text colors, bg,  etc.