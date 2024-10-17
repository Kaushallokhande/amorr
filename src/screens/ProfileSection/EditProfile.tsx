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
  const [newCoverImage, setNewCoverImage] = useState(null);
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

  const handleChildData = (childData) => {
    setTemp(childData);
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

        <CoverImage />
        
        <View className="mb-16">
          <ProfilePhoto width={200} ProfileImage={AyushImage} />
        </View>

        <EditPreferences
          sliderData={handleChildData}
          setSliderStatus={setStatus}
          Preferences={Preferences}
          setPreferences={setPreferences}
          lifeStyle={lifeStyle}
          setLifeStyle={setLifeStyle}
        />

        {status && <BottomToUpSlider sliderContent={temp} setStatus={setStatus} />}
      </ScrollView>
    </View>
  );
}
