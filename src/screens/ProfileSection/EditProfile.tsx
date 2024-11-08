import React, {useState} from 'react';
import {View, ScrollView, Text} from 'react-native';
import CoverImage from '../../components/ProfileSection/CoverImage';
import EditPreferences from '../../components/ProfileSection/EditPreferences';
import AyushImage from '../../../assets/AyushProfile.png';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfilePhoto from '../../components/ProfilePhoto';
import BottomToUpSlider from '../../components/ProfileSection/BottomToUpSlider';
import Icon from 'react-native-vector-icons/Entypo';
import {Button} from 'react-native-paper';

export default function EditProfile() {
  const [temp, setTemp] = useState({
    field: '',
    options: [],
  });
  const [finalData, setFinalData] = useState({
    profileVerify: 'false',
    profilePic: AyushImage,
    name: 'Deepak kumar shah',
    coverPic: AyushImage,
    bio: 'i am a good boy',
    gender: '',
    lookingFor: '',
    location: 'indore madhyaPradesh',
    dob: '28 august 2003',
    height: '6 foot',
    relationshipPreference: '',
    education: 'dav school',
    userPhotos: [AyushImage, AyushImage, AyushImage],
    prompts: [
      {
        question: "What's your favorite hobby?",
        answer: 'I love playing basketball.',
      },
      {
        question: "What's your dream vacation?",
        answer: 'A trip to Japan to experience the culture and food.',
      },
    ],
    smoke: '',
    religion: '',
    pet: '',
    alcohol: '',
    gym: '',
    wheather: '',
    interests: [],
    language: [],
  });
  const [status, setStatus] = useState(false);
  const handleChildData = (field, options) => {
    console.log(field + options);
    setTemp({field: field, options: options});
  };
  return (
    <View>
      <ScrollView>
        <View className="flex flex-row justify-between pt-7 px-5">
          <Icon name="cross" size={30} onPress={() => {}} />
          <Text className="text-defaultText font-bold text-2xl">
            Edit Profile
          </Text>
          <Button onPress={() => setStatus(true)} className="w-20">
            <Text className="text-xl">Save</Text>
          </Button>
        </View>

        <Text className="text-lightGrayText m-2 text-center">
          Lorem ipsum dolor sit amet consectetur
        </Text>

        <CoverImage finalData={finalData} setFinalData={setFinalData} />
        <View className="mb-16">
          <ProfilePhoto
            width={200}
            finalData={finalData}
            setFinalData={setFinalData}
          />
        </View>
        <EditPreferences
          finalData={finalData}
          setFinalData={setFinalData}
          handleChildData={handleChildData}
          setSliderStatus={setStatus}
        />
        {status && (
          <BottomToUpSlider
            finalData={finalData}
            setFinalData={setFinalData}
            sliderContent={temp}
            setStatus={setStatus}
          />
        )}
      </ScrollView>
    </View>
  );
}
