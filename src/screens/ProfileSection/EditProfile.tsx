import React, { useState } from 'react';
import { View, ScrollView, Text } from 'react-native';
import CoverImage from '../../components/ProfileSection/CoverImage';
import EditPersonalInfo from '../../components/ProfileSection/EditPersonalInfo';
import AyushImage from '../../../assets/AyushProfile.png';
import { RxCross2 } from 'react-icons/rx';
import EditPreferences from '../../components/ProfileSection/EditPreferences';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfilePhoto from '../../components/ProfilePhoto';
import BottomToUpSlider from '../../components/ProfileSection/BottomToUpSlider'
import { TbUvIndex } from 'react-icons/tb';
import { Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Entypo';
export default function EditProfile() {
  const [temp,setTemp]=useState([]);
  const[status,setStatus]=useState(false); 
  const handleChildData=(childData)=>{//call back for getting data from child
    setTemp(childData);
    //setStatus(childData);
  }
  const [newCoverImage, setNewCoverImage] = useState(null);
  const [Preferences, setPrefernces] = useState({
    "What is Your Gender": 'Male',
    "Looking For": 'Female',
    "Relationship Type": 'Situationship',
    "Preferred Age Range": "25-30",
  });
  const [lifeStyle, setlifeStyle] = useState({
    "Do you smoke?": 'Yes',
    "what is your religion?": 'Female',
    "do you own a pet?": 'Situationship',
    "do you drink alcohol": "25-30",
    "How often do you excercise or go to gym?": "25-30",
    "Your favourite weather?": "Winter"
  });
<<<<<<< HEAD
 
=======
  const [status, setStatus] = useState(false);
>>>>>>> a7aa19ed85c6da4ffabc350f9943cda9a252c96c

  return (
    <View>
      <ScrollView>
        <View className="flex flex-row justify-between pt-7 px-5">
          <Text className="text-defaultText text-3xl w-20">
            <Icon name="cross" size={30} />
          </Text>
          <Text className=" text-defaultText font-bold text-2xl">
            Edit Profile
          </Text>
          <Button onPress={() => setStatus(true)} className="w-20">
            <Text className="text-xl">Save</Text>
          </Button>
        </View>
        <Text className='text-lightGrayText m-2 text-center'>
          Lorem ipsum dolor sit amet consectetur
        </Text>
<<<<<<< HEAD
        <Text className="text-defaultText text-2xl">Save</Text>
      </View>
      <Text className='text-defaultText m-2 text-center'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimo
      </Text>
      <CoverImage />
      <View className="mb-16">
        <ProfilePhoto width={200} ProfileImage={AyushImage} />
      </View>
     
        <EditPreferences  sliderData={handleChildData} setSliderStatus={setStatus} Preferences={Preferences} setPreferences={setPrefernces} lifeStyle={lifeStyle} setlifeStyle={setlifeStyle}/> 
      {/* 
       */}
     
     
    </ScrollView>
    {status &&  <BottomToUpSlider sliderContent={temp} setStatus={setStatus}/>}
=======
        <CoverImage />
        <View className="mb-16">
          <ProfilePhoto width={200} ProfileImage={AyushImage} />
        </View>

        <EditPreferences Preferences={Preferences} setPreferences={setPrefernces} lifeStyle={lifeStyle} setlifeStyle={setlifeStyle} />
      </ScrollView>
      {status && <BottomToUpSlider setStatus={setStatus} />}
>>>>>>> a7aa19ed85c6da4ffabc350f9943cda9a252c96c
    </View>
  );
}
