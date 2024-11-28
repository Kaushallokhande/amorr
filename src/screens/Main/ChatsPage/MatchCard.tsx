import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, {useEffect} from 'react';
import callApi from '../../../util/api';
import userIcon from '../../../../assets/userIcon.jpeg';
import {useNavigation} from '@react-navigation/native';

export default function MatchCard({index, match}: any) {
  const navigation = useNavigation();
  const [curProfile, setCurProfile] = React.useState<any>({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await callApi(
          `/profile/fetch/id`,
          {profileID: match?.senderID},
          'POST',
        );
        if (response?.statusCode === 200) {
          setCurProfile(response.data);
        }
      } catch (error) {
        console.error('Error making API request:', error, 'h');
      }
    };
    fetchProfile();
  }, [match?.senderID]);

    return (
        <TouchableOpacity
            onPress={() => navigation.navigate('DirectMessagePage')}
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
                    <Text className="text-defaultText text-[14px] font-[500]">
                        New Match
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
