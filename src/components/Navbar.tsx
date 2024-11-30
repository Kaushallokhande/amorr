import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { BiPhotoAlbum } from 'react-icons/bi';

import navbarIcon from '../../assets/navbarIcon.png';
import chatIcon from '../../assets/chatBtn.png'
import vibesIcon from '../../assets/vibesBtn.png'
import premiumIcon from '../../assets/premiumBtn.png'
import profileIcon from '../../assets/profileBtn.png'
import LinearGradient from 'react-native-linear-gradient';

const Navbar = ({navigation} : any) => {
    return (
        <LinearGradient
            className="w-full h-[12vh] z-[10] flex-row justify-between items-center p-4 py-3 absolute bottom-0"
            colors={['#994ECC70', 'transparent']}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
        >
            <TouchableOpacity className="flex flex-row items-center w-[20%] h-full" onPress={() => navigation?.navigate('HomeMatchPage')}>
                <Image className="h-full" source={navbarIcon} />
            </TouchableOpacity>
            <View className="bg-white h-[75%] w-[80%] rounded-full flex flex-row items-center justify-around">
                <TouchableOpacity onPress={() => navigation.navigate('ChatsPage')}>
                    <Text className="text-defaultText h-full pt-[50%]">
                        <Image className="" source={chatIcon} />
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text className="text-defaultText h-full pt-[50%]">
                        <Image className="" source={vibesIcon} />
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('TaskOverview')}>
                    <Text className="text-defaultText h-full pt-[50%]">
                        <Image className="" source={premiumIcon} />
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('PersonalProfile')}>
                    <Text className="text-defaultText h-full pt-[50%]">
                        <Image className="" source={profileIcon} />
                    </Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
};

export default Navbar;


