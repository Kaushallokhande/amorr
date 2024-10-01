import React, {useState} from 'react';
import {View, Image,Button, Text} from 'react-native';
import {ProgressBar} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import LookingFor from '../../../assets/LookingForImg.png';
import LocationImage from '../../../assets/LocationImg.png';
import AuthButton from '../AuthButton';
import Textarea from './TextArea';
import RelationShipPreferenceImage from '../../../assets/RelationShipPreference.png';
import AboutYourSelf from '../../../assets/TellUsAboutYourSelf.png';
import Gender from './Gender';
import GenderImage from '../../../assets/GenderImage.png';
import {TouchableOpacity} from 'react-native-gesture-handler';
export default function InputForm() {
  const [selectedGender, setSelectedGender] = useState('');
  const [text,onChangeText]=useState('Write something...');
  const [formData, setFormData] = useState({
    gender: '',
    LookingFor: '',
    location: '',
    Height:'',
    
  });
  const [currentStep, setCurrentStep] = useState(0);
  const info = {
    0: {
      Header: 'What’s your gender?',
      Description:
        'Your Gender information will be updated on your profile page and this will displayed publicly on your dashboard.',
      image: GenderImage,
      inputForm: (
        <Gender
          selectedGender={formData.gender}
          setSelectedGender={value => handleInputChange('gender', value)}
        />
      ),
    },
    1: {
      Header: 'Looking For?',
      Description:
        'your Preference will be updated on your profilepage and this will affect your feed recommendations.',
      image: LookingFor,
      inputForm: (
        <Gender
          selectedGender={formData.gender}
          setSelectedGender={value => handleInputChange('gender', value)}
        />
      ),
    },
    2: {
      Header: 'What’s your height?',
      Description:
        'Your Height information will be updated on your profile page and this will displayed publicly on your Dashboard.',
      image: null,
      inputForm: null,
    },
    3: {
      Header: 'Tell us a bit about yourself.',
      Description:
        'Your bio will be updated on your profile page and displayed publicly on your dashboard',
      image: AboutYourSelf,
      inputForm: <Textarea text={text} onChangeText={onChangeText} />,
    },
    4: {
      Header: 'Your Location',
      Description:
        'Share your location to help find nearby matches and connections',
      image: LocationImage,
      inputForm: null,
    },
    5: {
      Header: 'Your Relationship Preference',
      Description:
        "Choose the type of connection you're looking for to help us find the right matches for you.",
      image: RelationShipPreferenceImage,
      inputForm: null,
    },
  };
  //handle data update
  const handleInputChange = (key, value) => {
    setFormData(prevData => ({
      ...prevData,
      [key]: value,
    }));
  };
  const handleNext = () => {
    if (currentStep < Object.keys(info).length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      submitForm();
    }
  };
  const submitForm = () => {
    console.log('final form data:', formData);
  };

  return (
    <View className="flex-1">
      <View>
        <LinearGradient
          colors={['#994ECC', '#5108C4']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={{flex: 1}}>
          <ProgressBar progress={(currentStep + 1) / Object.keys(info).length} className="h-3" />
        </LinearGradient>
      </View>
      <View className="mx-auto mt-8 p-4 items-center">
        {info[currentStep].image&&<Image source={info[currentStep].image}/>}
      </View>
      <Text className="text-defaultText text-center text-3xl font-bold">
        {info[currentStep].Header}
      </Text>
      <Text className="text-center m-3 text-lightGrayText">
        {info[currentStep].Description}
      </Text>
      {/* this section is for gender selection */}
      <View>
        {info[currentStep].inputForm}
      </View>
      <View className="mb-5 p-4">
        <Button onPress={handleNext} title="continue"/>
      </View>
    </View>
  );
}
