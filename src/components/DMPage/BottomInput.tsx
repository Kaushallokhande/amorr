import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import msgIcon from '../../../assets/msgSend.png';
import { useNavigation } from '@react-navigation/native';

export default function BottomInput() {
  const navigation = useNavigation();
    const [message, setMessage] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const goToGamePage = () => {
        navigation.navigate("GamePage");
    };
    return (
        <View className="absolute bottom-0 flex flex-row gap-3 p-4 pb-5 pt-0 w-full">
            <View className="px-4 bg-white rounded-3xl shadow w-[83%] flex flex-row items-center justify-between">
                <TouchableOpacity>
                    <Icon
                        name="attachment"
                        color={"#000"}
                        size={30}
                        className="transform rotate-90"
                        style={{ transform: "rotate(270deg)" }}
                    />
                </TouchableOpacity>
                <TextInput
                    value={message}
                    onChangeText={(value) => setMessage(value)}
                    placeholder="Message"
                    placeholderTextColor="gray"
                    className="ml-3 text-[15px] w-[77%]"
                />
                <TouchableOpacity onPress={() => goToGamePage()}>
                    <Icon2
                        name="gamepad"
                        color={"#000"}
                        size={28}
                    />
                </TouchableOpacity>
            </View>
            <TouchableOpacity className="flex flex-row items-center justify-center p-4 bg-white rounded-3xl shadow w-[15%]">
                <Image
                    source={msgIcon}
                    className="w-[25px] h-[25px]"
                />
            </TouchableOpacity>
        </View>
    )
}