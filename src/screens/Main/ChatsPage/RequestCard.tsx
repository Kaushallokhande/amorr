// import { View, Text, TouchableOpacity, Image } from 'react-native'
// import React, { useEffect } from 'react'
// import callApi from '../../../util/api';
// import userIcon from '../../../../assets/userIcon.jpeg';
// import { useNavigation } from '@react-navigation/native';

// export default function RequestCard({ index, match }: any) {
//     const navigation = useNavigation();
//     const [user, setUser] = React.useState<any>();
//     const [curProfile, setCurProfile] = React.useState<any>({});

//     useEffect(() => {
//         const getProfile = async (id: any) => {
//             // const profile = await getProfile(id);
//             // setUserName(profile?.userName);
//             // setCurProfile(profile);

//             try {
//                 const response = await callApi(`/profile/fetch/id`, { profileID: id }, 'POST');
//                 if (response?.statusCode === 200) {
//                     // console.log(response?.data, "get profile");
//                     return response?.data;
//                 }
//             } catch (error) {
//                 console.error('Error making API request:', error, "h")
//                 throw error;
//             }
//         }
//         setCurProfile(getProfile(match?.senderID));
//         console.log(match, "matchwa")
//         console.log(curProfile?._j, "sender profile");
//         console.log(match);
//     }, []);

//     useEffect(() => {
//         const getUserName = async (id: any) => {
//             console.log("call")
//             try {
//                 const response = await callApi(`/auth/get_user`, { userId: id }, 'POST');
//                 if (response?.statusCode === 200) {
//                     console.log(response?.data, "user");
//                     setUser(response?.data);
//                 }
//             } catch (error) {
//                 console.error('Error making API request:', error, "h")
//                 throw error;
//             }
//         }
//         getUserName(curProfile?._j?.userID);
//     }, [curProfile]);

//     const getRelativeTime = (dateTimeString: string) => {
//         const date = new Date(dateTimeString);
//         const today = new Date();
//         const yesterday = new Date(today);
//         yesterday.setDate(yesterday.getDate() - 1);

//         if (date.toDateString() === today.toDateString()) {
//             return date.toLocaleTimeString('en-US', {
//                 hour: '2-digit',
//                 minute: '2-digit',
//             });
//         } else if (date.toDateString() === yesterday.toDateString()) {
//             return 'Yesterday';
//         } else {
//             return `${date.toLocaleString('default', {
//                 month: '2-digit',
//             })}/${date.toLocaleString('default', {
//                 day: '2-digit',
//             })}/${date.getFullYear()}`;
//         }
//     };


//     return (
//         <TouchableOpacity
//             onPress={() => navigation.navigate('OtherProfile', { profileId: match?.senderID })}
//             key={index}
//             className="p-4 flex flex-row items-center justify-between">
//             <View className="flex flex-row items-center gap-[10px]">
//                 <Image
//                     source={match?.profilePic || userIcon}
//                     className="w-[60px] h-[60px] rounded-full object-cover border border-black"
//                 />
//                 <View>
//                     <Text className="text-defaultText text-[18px] font-[500]">
//                         {user?.username || "no name"}
//                     </Text>
//                     {/* <Text className="text-defaultText">{checkMsg(match.msg)}</Text> */}
//                 </View>
//             </View>
//             <View>
//                 <Text
//                     className={`text-defaultText font-[600]`}>
//                     {getRelativeTime(match?.createdAt)}
//                 </Text>
//             </View>
//         </TouchableOpacity>
//     )
// }


import { View, Text, TouchableOpacity, Image } from 'react-native';
import React, { useEffect } from 'react';
import callApi from '../../../util/api';
import userIcon from '../../../../assets/userIcon.jpeg';
import { useNavigation } from '@react-navigation/native';

export default function MatchCard({ index, match }: any) {
    const navigation = useNavigation();
    const [curProfile, setCurProfile] = React.useState<any>({});

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await callApi(`/profile/fetch/id`, { profileID: match?.senderID }, 'POST');
                if (response?.statusCode === 200) {
                    setCurProfile(response.data);
                }
            } catch (error) {
                console.error('Error making API request:', error, "h");
            }
        };
        fetchProfile();
    }, [match?.senderID]);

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
            onPress={() => navigation.navigate('OtherProfile', { profileId: match?.senderID })}
            key={index}
            className="p-4 flex flex-row items-center justify-between">
            <View className="flex flex-row items-center gap-[10px]">
                <Image
                    source={curProfile?.profilePic || userIcon}
                    className="w-[60px] h-[60px] rounded-full object-cover border border-black"
                />
                <View>
                    <Text className="text-defaultText text-[18px] font-[500]">
                        {curProfile?.userName || "no name"}
                    </Text>
                    {/* <Text className="text-defaultText">{checkMsg(match.msg)}</Text> */}
                </View>
            </View>
            <View>
                <Text
                    className={`text-defaultText font-[600]`}>
                    {getRelativeTime(match?.createdAt)}
                </Text>
            </View>
        </TouchableOpacity>
    );
}
