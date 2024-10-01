import {View, Image, Text, Button} from 'react-native';
import {useState} from 'react';
import React from 'react';
import BirthDateImg from '../../assets/BirthdateImg.png';
import {TouchableOpacity} from 'react-native-gesture-handler';
// import { Picker } from '@react-native-picker/picker';
import {ProgressBar} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { Picker } from '@react-native-picker/picker';
import DropdownMenu from '../components/Dropdown';
export default function BirthDatePage() {
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [year, setYear] = useState('');
  const resetHandler = () => {
    setMonth('');
    setYear('');
    setDay('');
  };
  return (
    <View className="flex-1">
      <View>
        <LinearGradient
          colors={['#994ECC', '#5108C4']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={{flex: 1}}>
          <ProgressBar progress={0.15} className="h-3" />
        </LinearGradient>
      </View>
      <View className="items-center m-8 mt-[50px]">
        <Image className="w-full m-3" source={BirthDateImg} />
      </View>
      <Text className="text-defaultText text-center text-3xl font-bold">
        When's your Birthday?
      </Text>
      <Text className="text-defaultText opacity-50 text-center text-sm mb-8 w-[80%] mx-auto">
        Your Age Information will be Updated On your Profile Page And will be
        Publicaly displayed On your Dashboard
      </Text>
      <View>
        <Picker selectedValue={month}>
          {/* <Picker.Item label="Month" value="" /> */}
          {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => (
            <Picker.Item className="text-center text-defaultText" key={month} label={month} value={month} />
          ))}
        </Picker>
        <Picker>
          <Picker.Item label="Day" value="" />
        </Picker>
        <Picker>
          <Picker.Item label="Year" value="" />
        </Picker>
        {/* <DropdownMenu items={} placeholder="Month" onSelect={() => {console.log("hehe")}} /> */}

      </View>
      <TouchableOpacity className=" justify-center mx-auto">
        <Text
          className="text-blue-400 text-lg w-20 text-center rounded-3xl p-2 bg-[#D3D3D3]"
          title="Reset"
          onPress={resetHandler}
          color="#D3D3D3">
          Reset
        </Text>
      </TouchableOpacity>

      <TouchableOpacity className="mt-[140] p-10 ">
        <Button
          title="Continue"
          disabled={!month || !day || !year}
          color={!month || !day || !year ? '#ccc' : '#6200EE'}
          className="mt-6 opacity-50 rounded-2xl"
        />
      </TouchableOpacity>
    </View>
  );
}
