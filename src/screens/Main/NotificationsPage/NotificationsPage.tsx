import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/Octicons';
import amorrCoin from '../../../../assets/amorrCoin.png';
import addStory from '../../../../assets/addStory.png';
import { ScrollView } from 'react-native';
import Navbar from '../../../components/Navbar';
import { format, isToday, isYesterday, isThisWeek, isBefore, startOfWeek, subDays } from 'date-fns';

export default function NotificationsPage({ navigation }: any) {
    const [curUser, setCurUser] = useState<any>("Ayush Awasthi");
    const [curCoins, setCurCoins] = useState<any>(208);
    const [notifications, setNotifications] = useState<any>([
        {
            userName: "Ananya Pandey",
            image: "https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg",
            label: "Ananya completed her task!",
            viewed: false,
            nav: "ChatsPage",
            time: "2024-10-08T00:01:00+05:30"
        },
        {
            userName: "Ishita Mehrotra",
            image: "https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            label: "Ishita liked your profile!",
            viewed: true,
            nav: "ChatsPage",
            time: "2024-10-08T00:01:00+05:30"
        },
        {
            userName: "Nandini Singh",
            image: "https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg",
            label: "Nandini sent you a wave! Tap to chat.",
            viewed: false,
            nav: "ChatsPage",
            time: "2024-10-12T00:01:00+05:30"
        },
        {
            userName: "Kanishtha Mishra",
            image: "https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            label: "Kanishtha is interested in you!",
            viewed: false,
            nav: "ChatsPage",
            time: "2024-10-08T00:01:00+05:30"
        },
        {
            userName: "Ananya Pandey",
            image: "https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg",
            label: "Ananya sent you a message. Tap to Chat!",
            viewed: false,
            nav: "ChatsPage",
            time: "2024-10-12T00:01:00+05:30"
        },
        {
            userName: "Ishita Mehrotra",
            image: "https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            label: "Ishita commented on your profile.",
            viewed: true,
            nav: "ChatsPage",
            time: "2024-10-12T00:01:00+05:30"
        },
        {
            userName: "Nandini Singh",
            image: "https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg",
            label: "Nandini liked your photo!",
            viewed: false,
            nav: "ChatsPage",
            time: "2024-10-12T00:01:00+05:30"
        },
        {
            userName: "Kanishtha Mishra",
            image: "https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            label: "Kanishtha sent a message. Tap to Chat",
            viewed: false,
            nav: "ChatsPage",
            time: "2024-09-08T00:01:00+05:30"
        }
    ]);

    const today = new Date();
    const yesterday = subDays(today, 1);
    const startOfCurrentWeek = startOfWeek(today, { weekStartsOn: 1 });

    const tillYesterday = notifications.filter((notification: any) => {
        const notificationDate = new Date(notification.time);
        return isYesterday(notificationDate);
    });

    const earlierThisWeek = notifications.filter((notification: any) => {
        const notificationDate = new Date(notification.time);
        return isThisWeek(notificationDate, { weekStartsOn: 1 }) && !isYesterday(notificationDate);
    });

    const olderThanThisWeek = notifications.filter((notification: any) => {
        const notificationDate = new Date(notification.time);
        return isBefore(notificationDate, startOfCurrentWeek);
    });


    const getRelativeTime = (dateTimeString: string) => {
        const date = new Date(dateTimeString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (date.toDateString() === yesterday.toDateString()) {
            return "Yesterday";
        } else {
            return `${date.toLocaleString('default', { month: '2-digit' })}/${date.toLocaleString('default', { day: '2-digit' })}/${date.getFullYear()}`;
        }
    }


    const getRelativeDay = (dateTimeString: string) => {
        const date = new Date(dateTimeString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const firstDayOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
        const lastDayOfWeek = new Date(firstDayOfWeek);
        lastDayOfWeek.setDate(lastDayOfWeek.getDate() + 6);

        if (date.toDateString() === today.toDateString()) {
            return 0;
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 0;
        } else if (date >= firstDayOfWeek && date <= lastDayOfWeek) {
            return 1;
        } else {
            return 2;
        }
    }


    return (
        <View className="flex-1">
            {/* <Navbar /> */}
            <View className="bg-white flex flex-row items-center justify-between p-5">
                <View className="flex flex-row items-center">
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text className="text-defaultText text-[25px]">
                            <Icon
                                name="chevron-left"
                                color={"#000"}
                                size={45}
                            />
                        </Text>
                    </TouchableOpacity>
                    <Text className="text-defaultText text-[25px] font-[500]">
                        Notifications
                    </Text>
                </View>
                <View className="flex flex-row items-center gap-[10px]">
                    <Icon name="information" color={"#3B3535"} size={30} />
                    <Image source={amorrCoin} className="w-[30px] h-[30px]" />
                    <Text className="text-defaultText text-[22px]">{curCoins}</Text>
                </View>
            </View>
            <ScrollView className="p-4 pt-0">
                {tillYesterday.length > 0 && <View className="">
                    {tillYesterday.map((match: any, index: any) => (
                        <TouchableOpacity onPress={() => navigation.navigate(match.nav)} key={index} className="p-4 flex flex-row items-center justify-between" >
                            <View className="flex flex-row items-center gap-[20px]">
                                <Image source={{ uri: match.image }} className="w-[60px] h-[60px] rounded-full" />
                                <View>
                                    <Text className="text-defaultText">{match.label}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>}
                {earlierThisWeek.length > 0 && <View className="border-t border-gray-400">
                    <Text className="text-defaultText text-[18px] font-[600] p-4">Earlier This Week</Text>
                    {earlierThisWeek.map((match: any, index: any) => (
                        <TouchableOpacity onPress={() => navigation.navigate(match.nav)} key={index} className="p-4 flex flex-row items-center justify-between" >
                            <View className="flex flex-row items-center gap-[20px]">
                                <Image source={{ uri: match.image }} className="w-[60px] h-[60px] rounded-full" />
                                <View>
                                    <Text className="text-defaultText">{match.label}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>}
                {olderThanThisWeek.length > 0 && <View className="border-t border-gray-400">
                    <Text className="text-defaultText text-[18px] font-[600] p-4">Older Notifications</Text>
                    {olderThanThisWeek.map((match: any, index: any) => (
                        <TouchableOpacity onPress={() => navigation.navigate(match.nav)} key={index} className="p-4 flex flex-row items-center justify-between" >
                            <View className="flex flex-row items-center gap-[20px]">
                                <Image source={{ uri: match.image }} className="w-[60px] h-[60px] rounded-full" />
                                <View>
                                    <Text className="text-defaultText">{match.label}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>}
            </ScrollView>
        </View>
    )
}