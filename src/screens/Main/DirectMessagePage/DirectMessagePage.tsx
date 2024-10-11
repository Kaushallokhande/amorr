import { View, Text, Image, TouchableOpacity } from 'react-native'
import AyushImage from '../../../../assets/AyushProfile.png';
import userIcon from '../../../../assets/userIcon.jpeg';
import React, { useState } from 'react'
import { ScrollView } from 'react-native-gesture-handler';
import UserConvo from '../../../components/DMPage/UserConvo';
import BottomInput from '../../../components/DMPage/BottomInput';
// import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';



export default function DirectMessagePage({ navigation }: any) {

    const [partner, setPartner] = useState({
        name: 'Ananya Pandey',
        image: AyushImage
    });

    const [curUser, setCurUser] = useState({
        name: 'Ayush Awasthi',
        image: AyushImage
    });


    const [messages, setMessages] = useState([
        {
            sender: "Ayush Awasthi",
            message: "Hi, I am looking for a partner",
            reciever: "Ayush Awasthi1",
        },
        {
            sender: "Ananya Pandey",
            message: "Oh hi, the same I percieve!",
            reciever: "Ayush Awasthi",
        },
        {
            sender: "Ananya Pandey",
            message: "Where are you from?",
            reciever: "Ayush Awasthi",
        },
    ])

    return (
        <View>
            <View className="flex h-full">
                <View className="flex flex-row items-center p-4 gap-3 bg-white shadow-lg">
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text className="text-defaultText text-[25px]">
                            <Icon
                                name="chevron-left"
                                color={"#000"}
                                size={45}
                            />
                        </Text>
                    </TouchableOpacity>
                    <Image
                        className="h-[50px] w-[50px] rounded-full object-contain"
                        source={curUser.image ? curUser.image : userIcon}
                    />
                    <Text className="text-black text-[20px] font-[500]">{partner?.name}</Text>
                </View>
                <ScrollView className="p-6 min-h-[85%]">
                    {messages.map((message: any, index: any) => (
                        <UserConvo key={index} convo={message} />
                    ))}
                </ScrollView>
                <BottomInput />
            </View>
        </View>
    )
}