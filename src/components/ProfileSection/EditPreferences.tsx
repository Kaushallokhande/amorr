import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import {Button} from 'react-native-paper';
import EditPersonalInfo from './EditPersonalInfo';
import {useNavigation} from '@react-navigation/native';
import PhotoPicker from './PhotoPicker';
import AyushProfile from '../../../assets/AyushProfile.png';
import EditPrompts from './EditPrompts';
//import PremiumIcon from '../../../assets/PremiumIcon.png';
import PremiumIcon from '../../../assets/PremiumIcon.png';
import MultipleInterests from '../../screens/auth/register/MultipleInterests';
// import { Image } from 'react-native-svg';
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

const EditPreferences = ({
  preferenceOptions,
  lifeStyle,
  setlifeStyle,
  sliderData,
  setSliderStatus,
  personalInfo,
  setPersonalInfo,
  prompts,
  setPrompts,
}: any) => {
  const navigation = useNavigation();
  const [uploadedImages, setUploadedImages] = useState([
    {uri: AyushProfile},
    {uri: AyushProfile},
    {uri: AyushProfile},
  ]);
  const childData = childData => {
    setUploadedImages(childData);
  }
  //const [temp, setTemp] = useState([]);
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

  // const [lifeStyle, setLifeStyle] = useState({
  //   smoke: 'yes',
  //   Religion: 'Hindu',
  //   Pet: 'dog',
  //   Alcohol: 'Yes',
  //   Exercise: 'Yes',
  //   Weather: 'Winter',
  // });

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

  // const personalInfo = {
  //   name: 'Ayush Awasthi',
  //   age: '20',
  //   location: 'Lucknow, Uttar Pradesh',
  //   bio: "Hey, I'm Ayush, Just Another Soul Wandering Through The Labyrinth Of Dating Apps...",
  //   height: '178',
  //   birthday: '8 Oct, 2005',
  //   education: 'Higher Education',
  // };

  // const preferenceOptions = {
  //   ' What is your Gender?': ['Male', 'Female'],
  //   'Looking For': ['Male', 'Female'],
  //   'Relationship Type?': ['Casual', 'Serious', 'Situationship'],
  // };
  const LanguageOptions = {
    'Select your language': ['English', 'Hindi'],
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
      "Don't have but love",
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
        <TouchableOpacity className=" flex rounded-2xl bg-[#F5E0F7] flex-row p-3">
          <Image source={PremiumIcon} className="translate-y-1 w-6 h-6" />
          <Text className=" text-defaultText ml-5 text-lg">
            Verify Your Profile
          </Text>
        </TouchableOpacity>
        <EditPersonalInfo
          personalInfo={personalInfo}
          setPersonalInfo={setPersonalInfo}
        />
        <PhotoPicker
          childData={childData}
          UploadedImages={uploadedImages}
          setUploadedImages={setUploadedImages}
        />
        <EditPrompts prompts={prompts} setPrompts={setPrompts} />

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
    </View>
  );
};
export default EditPreferences;
// COMMENTS BY AYUSH
// Many things are not same as in UI, look into them all the paddings, radiuses, text colors, bg,  etc.
