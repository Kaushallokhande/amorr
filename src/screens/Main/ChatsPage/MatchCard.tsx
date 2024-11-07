import { View, Text, TouchableOpacity, Image } from 'react-native'
import React, { useEffect } from 'react'
import callApi from '../../../util/api';
import getProfile from '../../../util/getProfile';

export default function MatchCard({ index, match }: any) {
    const [userName, setUserName] = React.useState<any>();
    const [curProfile, setCurProfile] = React.useState<any>({});

    useEffect(() => {
        const getUserName = async (id: any) => {
            const profile = await getProfile(id);
            setCurProfile(profile);
        }
        getUserName(match?.senderID);
        console.log(match);
        console.log(curProfile);
    }, []);

    useEffect(() => {
        const getUserName = async (id: any) => {
            console.log("call")
            try {
                const response = await callApi(`/auth/get_user`, { userId: id }, 'POST');
                if (response?.statusCode === 200) {
                    console.log(response?.data);
                    setUserName(response?.data?.username);
                }
            } catch (error) {
                console.error('Error making API request:', error, "h")
                throw error;
            }
        }
        getUserName(curProfile?.userID);
    }, []);

    const getRelativeTime = (dateTimeString: string) => {
        const date = new Date(dateTimeString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
            });
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return `${date.toLocaleString('default', {
                month: '2-digit',
            })}/${date.toLocaleString('default', {
                day: '2-digit',
            })}/${date.getFullYear()}`;
        }
    };



    return (
        <TouchableOpacity
            onPress={() => {/* we will navigate from here to the profile of the user*/ }}
            key={index}
            className="p-4 flex flex-row items-center justify-between">
            <View className="flex flex-row items-center gap-[10px]">
                <Image
                    source={{ uri: match.image }}
                    className="w-[60px] h-[60px] rounded-full"
                />
                <View>
                    <Text className="text-defaultText text-[18px] font-[500]">
                        {userName || "no name"}
                    </Text>
                    {/* <Text className="text-defaultText">{checkMsg(match.msg)}</Text> */}
                </View>
            </View>
            <View>
                <Text
                    className={`text-defaultText font-[600]`}>
                    {getRelativeTime(match.createdAt)}
                </Text>
            </View>
        </TouchableOpacity>
    )
}