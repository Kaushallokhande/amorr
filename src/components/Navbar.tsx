import React from 'react';
import { View, Text, TouchableOpacity, Image} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import navbarIcon from '../../assets/navbarIcon.png';
import { BiPhotoAlbum } from 'react-icons/bi';

const Navbar = () => {
    return (
        <View className="w-full h-[12vh] mt-[88vh] border flex-row justify-between items-center p-4 py-3 fixed left-0 bottom-0 bg-black">
            <View className="flex flex-row items-center w-[20%] h-full">
                <Image className="h-full" source={navbarIcon} />
            </View>
            <View className="bg-white h-[75%] w-[80%] rounded-full flex flex-row items-center justify-around">
                <TouchableOpacity>
                    <Text className="text-defaultText">Matches</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text className="text-defaultText">Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text className="text-defaultText">Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Navbar;


