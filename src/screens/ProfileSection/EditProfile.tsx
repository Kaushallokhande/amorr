import React, { useState } from 'react';
import { View, ScrollView, Text } from 'react-native';
import CoverImage from '../../components/ProfileSection/CoverImage';
import EditPreferences from '../../components/ProfileSection/EditPreferences';
import AyushImage from '../../../assets/AyushProfile.png';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfilePhoto from '../../components/ProfilePhoto';
import BottomToUpSlider from '../../components/ProfileSection/BottomToUpSlider';
import Icon from 'react-native-vector-icons/Entypo';
import { Button } from 'react-native-paper';

export default function EditProfile() {
  const [temp, setTemp] = useState([]);
 // const [coverImage, setCoverImage] = useState(null);
  const [Preferences, setPreferences] = useState({
    "What is Your Gender": 'Male',
    "Looking For": 'Female',
    "Relationship Type": 'Situationship',
    "Preferred Age Range": "25-30",
  });
  const [lifeStyle, setLifeStyle] = useState({
    "Do you smoke?": 'Yes',
    "What is your religion?": 'None',
    "Do you own a pet?": 'No',
    "Do you drink alcohol?": "Occasionally",  
    "How often do you exercise or go to gym?": "Regularly",
    "Your favourite weather?": "Winter",
  });
  const [status, setStatus] = useState(false);
  const [coverImage, setCoverImage] = useState(AyushImage);
  const [ProfileImage, setProfileImage] = useState(AyushImage);
  const [personalInfo,setPersonalInfo]=useState({
    name: 'Deepak kumar shah',
    location: 'indore madhya pradesh',
    bio: 'i am a good boy',
    height: '6 foot',
    dob: '28/08/2003',
    education: 'dav school',
  });
  const [prompts, setPrompts] = useState([
    {
      question: "What's your favorite hobby?",
      answer: 'I love playing basketball.',
    },
    {
      question: "What's your dream vacation?",
      answer: 'A trip to Japan to experience the culture and food.',
    },
    // Add more sample prompts here if needed
  ]);
  const[uploadedImages,setUploadedImages]=useState(null);
  const preferenceOptions = {
    ' What is your Gender?': ['Male', 'Female'],
    'Looking For': ['Male', 'Female'],
    'Relationship Type?': ['Casual', 'Serious', 'Situationship'],
  };
  console.log(personalInfo);
  const handleChildData = ({childData}: any) => {
    setTemp(childData);
    console.log(childData);
  };
  return (
   
    <View>
       
      <ScrollView>
        <View className="flex flex-row justify-between pt-7 px-5">
          <Icon name="cross" size={30} onPress={() => {}} />
          <Text className="text-defaultText font-bold text-2xl">Edit Profile</Text>
          <Button onPress={() => setStatus(true)} className="w-20">
            <Text className="text-xl">Save</Text>
          </Button>
        </View>

        <Text className="text-lightGrayText m-2 text-center">
          Lorem ipsum dolor sit amet consectetur
        </Text>

        <CoverImage coverImage={coverImage} setCoverImage={setCoverImage} />
        
        <View className="mb-16">
          <ProfilePhoto width={200} ProfileImage={ProfileImage} SetProfileImage={setProfileImage} />
        </View>

        <EditPreferences
        preferenceOptions={preferenceOptions}
          personalInfo={personalInfo}
          setPersonalInfo={setPersonalInfo}
          prompts={prompts}
          setPrompts={setPrompts}
          sliderData={handleChildData}
          setSliderStatus={setStatus}
          Preferences={Preferences}
          setPreferences={setPreferences}
          lifeStyle={lifeStyle}
          setLifeStyle={setLifeStyle}
        />

        {status && (
          <BottomToUpSlider sliderContent={temp} setStatus={setStatus} />
        )}
      </ScrollView>
    </View>
  );
}
