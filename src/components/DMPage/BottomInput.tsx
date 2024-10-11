import { View, Text, Image, TextInput } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/Entypo';
import msgIcon from '../../../assets/msgSend.png';

export default function BottomInput() {
    const [message, setMessage] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    return (
        <View className="flex flex-row gap-3 p-4 w-full">
            <View className="p-4 bg-white rounded-xl shadow w-[83%]">
                <Icon
                    name="attachment"
                    color={"#000"}
                    size={25}
                />
                <TextInput
                    value={message}
                    onChangeText={(value) => setMessage(value)}
                    placeholder="Message"
                    placeholderTextColor="gray"
                />
            </View>
            <View className="p-4 bg-white rounded-xl shadow w-[15%]">
                <Image
                    source={msgIcon}
                    className="w-[30px] h-[30px]"
                />
            </View>
        </View>
    )
}