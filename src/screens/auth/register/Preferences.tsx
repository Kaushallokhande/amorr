import React, { useState } from 'react';
import { View, Image, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import LookingFor from '../../../../assets/LookingForImg.png';
import LocationImage from '../../../../assets/LocationImg.png';
import AuthButton from '../../../components/AuthButton';
import Textarea from '../../../components/Preferences/TextArea';
import RelationShipPreferenceImage from '../../../../assets/RelationShipPreference.png';
import AboutYourSelf from '../../../../assets/TellUsAboutYourSelf.png';
import GenderSelector from '../../../components/Preferences/Gender';
import GenderImage from '../../../../assets/GenderImage.png';
import HeightSelector from '../../../components/HeightSelector';
import RelationShipPreferences from '../../../components/Preferences/RelationShipPreference';
import BirthDateImg from '../../../../assets/BirthdateImg.png';
import HeightSlider from '../../../components/ProfileSection/HeightSlider';
import BirthDatePage from '../../BirthDatePage';
import LocationInput from '../../../components/Preferences/LocationInput';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import callApi from '../../../util/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LocationSelector from '../../../components/Preferences/LocationPage';
export default function InputForm({ navigation, route }: any) {
  const [userID, setUserID] = useState('673f497b69ad4548a9eaa681');
  const [formData, setFormData] = useState({
    userID: userID,
    profilePic: '',
    dob: '',
    gender: '',
    lookingFor: '',
    height: '',
    location: {},
    bio: '',
    relationshipPreference: '',
    edu: ''
  });
  const [currentStep, setCurrentStep] = useState(0);
  const handleSubmit = async () => {
    console.log(formData);
    const {
      userID,
      dob,
      gender,
      lookingFor,
      height,
      bio,
      relationshipPreference,
      edu,
      location
    } = formData;

    // Basic validation
    if (!userID || !dob || !gender || !lookingFor || !height || !bio || !relationshipPreference|| !edu) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }
    try {
      const result = await callApi('/profile/update', formData, 'POST');
      if (result.statusCode === 200) {
        navigation.navigate('SetupEducation');
      } else {
        Alert.alert('Error', result.message || 'Something went wrong');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to register. Please try again later.');
    }
  };

  // Step information and form elements
  const info = {
    0: {
      Header: "When's your birthday?",
      Description:
        'Your Age Information will be Updated On your Profile Page And will be Publicly displayed On your Dashboard',
      image: BirthDateImg,
      inputForm: (
        <BirthDatePage navigation={navigation} formData={formData} setFormData={setFormData} />
      ),
    },
    1: {
      Header: 'What’s your gender?',
      Description:
        'Your gender will be displayed publicly on your profile page.',
      image: GenderImage,
      inputForm: (
        <GenderSelector
          selectedGender={formData.gender}
          setSelectedGender={(value: any) => handleInputChange('gender', value)}
        />
      ),
    },
    2: {
      Header: 'Looking For?',
      Description: 'This preference will affect your feed recommendations.',
      image: LookingFor,
      inputForm: (
        <GenderSelector
          selectedGender={formData.lookingFor}
          setSelectedGender={(value: any) => handleInputChange('lookingFor', value)}
        />
      ),
    },
    3: {
      Header: 'What’s your height?',
      Description: 'Your height will be displayed on your profile page.',
      HeightSelector: <HeightSelector
        selectedHeight={formData.height}
        setSelectedHeight={(value: any) => handleInputChange('height', value)}
      />,
      image: null,
      inputForm: null,
    },
    4: {
      Header: 'Tell us a bit about yourself.',
      Description: 'Your bio will be displayed on your dashboard.',
      image: AboutYourSelf,
      inputForm: <Textarea
        text={formData.bio}
        setText={(value: any) => handleInputChange('bio', value)}
      />,
    },
    5: {
      Header: 'Your Location',
      Description: 'Share your location to help find nearby matches.',
      image: LocationImage,
      inputForm: <LocationSelector
        location={formData.location}
        setLocation={(value: any) => handleInputChange('location', value)}
      />,
    },
    6: {
      Header: 'Your Relationship Preference',
      Description: "Choose the type of connection you're looking for.",
      image: RelationShipPreferenceImage,
      inputForm: (
        <RelationShipPreferences
          SelectRelationShipPreference={formData.relationshipPreference}
          setSelectRelationShipPreference={(value: any) =>
            handleInputChange('relationshipPreference', value)
          }
        />
      ),
    },
    7: {
      Header: 'Tell us about Your Education',
      Description: 'Share your location to help find nearby matches.',
      image: LocationImage,
      inputForm: <Textarea
        text={formData.edu}
        setText={(value: any) => handleInputChange('edu', value)}
      />,
    },
  };

  // Handle form input updates
  const handleInputChange = (key: any, value: any) => {
    setFormData(prevData => ({
      ...prevData,
      [key]: value,
    }));
  };

  // Handle next step logic
  const handleNext = () => {
    if (currentStep < Object.keys(info).length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      submitForm();
      navigation.navigate('HomeMatchPage');
    }
  };
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Submit form data
  const submitForm = async () => {
    console.log('Final form data:', formData);
    try {
      const response = await callApi('/profile/update', formData, 'POST');
      console.log(response);
      if (response.statusCode === 200) {
        console.log('User updated successfully');
        Alert.alert('Success', 'Profile completed successfully');
      } else {
        Alert.alert('Update Failed', 'Could not complete profile');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View className="flex-1 flex flex-col justify-between">
      <View>
        <LinearGradient
          colors={['#994ECC', '#5108C4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}>
          <ProgressBar
            progress={(currentStep + 1) / Object.keys(info).length}
            className="h-3"
          />
        </LinearGradient>
      </View>
      {currentStep > 0 && <TouchableOpacity className="p-4 z-10 absolute" onPress={() => handlePrevious()}>
        <Icon name="chevron-left" color={'#3B3535'} size={45} />
      </TouchableOpacity>}
      <ScrollView>
        <View className="mx-auto mt-20 items-center">
          {info[currentStep].image && (
            <Image source={info[currentStep].image} />
          )}
        </View>
        <Text className="text-defaultText mt-8 text-center text-3xl font-bold">
          {info[currentStep].Header}
        </Text>
        <Text className="text-center mt-8 w-[90%] mx-auto my-3 text-lightGrayText">
          {info[currentStep].Description}
        </Text>
        {/* Form step input */}
        <View>{info[currentStep].inputForm}</View>
        {info[currentStep].HeightSelector && info[currentStep].HeightSelector}
      </ScrollView>
      <View className="mb-5 p-4">
        <TouchableOpacity
          className="shadow w-full"
          style={{
            shadowColor: '#7A00E640',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.8,
            shadowRadius: 10,
            elevation: 8,
          }}
          onPress={currentStep < Object.keys(info).length - 1 ? handleNext : handleSubmit}>
          <LinearGradient
            className="rounded-xl"
            colors={['#994ECC', '#5108C4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <Text className="p-3 text-xl text-center text-[#FFFFFF]">
              {currentStep < Object.keys(info).length - 1 ? "Continue" : "Submit"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
