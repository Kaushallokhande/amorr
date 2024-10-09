import React, {useState} from 'react';
import {View, ScrollView, Text} from 'react-native';
import CoverImage from '../../components/ProfileSection/CoverImage';
import EditPersonalInfo from '../../components/ProfileSection/EditPersonalInfo';
import AyushImage from '../../../assets/AyushProfile.png';
import {RxCross2} from 'react-icons/rx';
import EditPreferences from '../../components/ProfileSection/EditPreferences';
import CircularProgressBar from '../../components/CirularProgressBar';
import ProfilePhoto from '../../components/ProfilePhoto';
import BottomToUpSlider from '../../components/ProfileSection/BottomToUpSlider'
export default function EditProfile() {
  const [newCoverImage, setNeCoverImage] = useState(null);
  return (
    <ScrollView>
      <View className="flex flex-row justify-between pt-7 px-5">
        <Text className="text-defaultText text-3xl"> X</Text>
        <Text className=" text-defaultText font-bold text-2xl">
          Edit Profile
        </Text>
        <Text className="text-defaultText text-2xl">Save</Text>
      </View>
      <Text className='text-defaultText m-2 text-center'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimo
      </Text>
      <CoverImage />
      <View className="mb-16">
        <ProfilePhoto width={200} ProfileImage={AyushImage} />
      </View>

      <EditPreferences />
      <BottomToUpSlider width={350}/>
    </ScrollView>
  );
}
