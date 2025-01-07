import {View, Text, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon2 from 'react-native-vector-icons/Octicons';
import { useNavigation } from '@react-navigation/native';
import {ScrollView} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import moment from 'moment';

import {
  format,
  isToday,
  isYesterday,
  isThisWeek,
  isBefore,
  startOfWeek,
  subDays,
} from 'date-fns';

export default function NotificationsPage() {
  const Navigation = useNavigation();
  const [curUser, setCurUser] = useState<any>('Ayush Awasthi');
  const [curCoins, setCurCoins] = useState<any>(208);
  const [likedNotifications, setLikedNotifications] = useState<any>(null);
  // We can have a function that generates timeOld parameter in this, later.
  const [notifications, setNotifications] = useState<any>([
    {
      userName: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Ananya completed her task!',
      viewed: false,
      type: 'liked', // Added this parameter in notifications to categorize and display them differently on frontend.
      nav: 'ChatsPage',
      time: '2024-10-08T00:01:00+05:30',
    },
    {
      userName: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Ishita liked your profile!',
      viewed: true,
      type: 'liked',
      nav: 'ChatsPage',
      time: '2024-10-08T00:01:00+05:30',
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Nandini sent you a wave! Tap to chat.',
      viewed: false,
      type: 'recieved_match',
      nav: 'ChatsPage',
      time: '2024-10-12T00:01:00+05:30',
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Nandiniiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii',
      viewed: false,
      type: 'liked',
      nav: 'ChatsPage',
      time: '2024-10-12T00:01:00+05:30',
    },
    {
      userName: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Kanishtha is interested in you!',
      viewed: false,
      type: 'recieved_match',
      nav: 'ChatsPage',
      time: '2024-12-10T17:10:00+05:30',
    },
    {
      userName: 'Ananya Pandey',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Ananya sent you a message. Tap to Chat!',
      viewed: false,
      type: 'liked',
      nav: 'ChatsPage',
      time: '2024-12-12T00:01:00+05:30',
    },
    {
      userName: 'Ishita Mehrotra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Ishita commented on your profile.',
      viewed: true,
      type: 'recieved_match',
      nav: 'ChatsPage',
      time: '2024-12-10T00:01:00+05:30',
    },
    {
      userName: 'Nandini Singh',
      image:
        'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg',
      label: 'Nandini liked your photo!',
      viewed: false,
      type: 'liked',
      nav: 'ChatsPage',
      time: '2024-10-12T00:01:00+05:30',
    },
    {
      userName: 'Kanishtha Mishra',
      image:
        'https://images.pexels.com/photos/825904/pexels-photo-825904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      label: 'Kanishtha sent a message. Tap to Chat',
      viewed: false,
      type: 'liked',
      nav: 'ChatsPage',
      time: '2024-09-08T00:01:00+05:30',
    },
  ]);

  useEffect(()=>{
    if( likedNotifications == null )
      updateNotificationsWithTimeOld();
      getLikedNotifications();
  },[]);

  const updateNotificationsWithTimeOld = () => {
    const updatedNotifications = notifications.map(notification => {
      const notificationTime = moment(notification.time);
      const now = moment();
  
      const diffInMinutes = now.diff(notificationTime, 'minutes');
      const diffInHours = now.diff(notificationTime, 'hours');
      const diffInDays = now.diff(notificationTime, 'days');
      const diffInMonths = now.diff(notificationTime, 'months');
      const diffInYears = now.diff(notificationTime, 'years');
  
      let timeOld = '';
      if (diffInMinutes < 60) {
        timeOld = `${diffInMinutes} min`;
      } else if (diffInHours < 24) {
        timeOld = `${diffInHours} hour`;
      } else if (diffInDays < 30) {
        timeOld = `${diffInDays} day`;
      } else if (diffInMonths < 12) {
        timeOld = `${diffInMonths} month`;
      } else {
        timeOld = `${diffInYears} year`;
      }
  
      return { ...notification, timeOld };
    });
  
    setNotifications(updatedNotifications);
  };
  const getLikedNotifications =() => {
    let likedNotif = [];
    for( let i=0 ; i<notifications.length ; i++ )
      if( notifications[i].type=="liked" )
        likedNotif.push({image: notifications[i].image});
    setLikedNotifications(likedNotif);
  };
  

  return (
    <View className="flex-1 bg-white">
      {/* <Navbar /> */}
      <View className="pt-6 pb-2 mb-2 justify-between flex-row items-center bg-white">
        <View className=" flex-row items-center">
          <Icon
            name="chevron-left"
            color="black"
            size={hp('5%')}
            style={{marginHorizontal: wp('2%')}}
            onPress={() => Navigation.goBack()}
          />
          <Text
            className="text-defaultText font-semibold"
            style={{ fontSize: rf(2.8) }}>
            Notifications
          </Text>
        </View>
        <Icon
            name="error"
            color="black"
            size={hp('3.5%')}
            style={{marginRight: 18}}
          />
      </View>

      

      {/* Notifications */}
      <ScrollView className="p-4 pt-0">
        { likedNotifications && likedNotifications.length > 0 &&
          <>
            <View className="border-b border-gray-300 pb-2">
              <Text 
                style={{ fontSize: rf(2.2) }}
                className="font-semibold text-black"
                >Liked You</Text>
            </View>
            <ScrollView horizontal>
              { likedNotifications.map((notification, index)=>(
                <View
                  style={{ 
                    height: hp('16%'), 
                    width: wp('20%'),
                    marginTop: hp('2%'),
                    marginRight: index==likedNotifications.length-1 ? 0 : wp('2%'),
                  }}
                >
                  <Image 
                    source={{ uri: notification.image }} 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      resizeMode: 'cover',
                      borderRadius: 12,
                    }}
                  />
                </View>
              ))}
            </ScrollView>
          </>
        }
        { notifications && notifications.length > 0 && 
          <View className="py-[2vh]">
            {notifications 
              && notifications.length > 0 
              && [...notifications]
              .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()) // Sort notifications dynamically
              .map((notification, index) => (
                <View 
                  key={index} // Add a unique key
                  className="border-b border-gray-300 h-[11vh] w-full flex-row items-center justify-between"
                >
                  <TouchableOpacity 
                    onPress={() => navigation.navigate(notification.nav)}
                    className="flex w-[15%] object-contain h-full justify-center items-center"
                  >
                    <Image
                      source={{ uri: notification.image }}
                      style={{ width: wp('11%'), height: wp('11%'), resizeMode: 'cover' }}
                      className="rounded-full mr-[3vw]"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => navigation.navigate(notification.nav)}
                    className="w-[70%] h-full justify-center items-start"
                  >
                    <Text
                      style={{ fontSize: rf(2) }}
                      className="text-defaultText flex-wrap"
                    >
                      {notification.label}
                    </Text>
                  </TouchableOpacity>
                  <View 
                    style={{ width: '15%' }}
                    className="flex-col justify-around items-center"
                  >
                    {notification.timeOld && (
                      <Text 
                        style={{ fontSize: rf(1.6) }} 
                        className="text-defaultText flex-wrap"
                      >
                        {notification.timeOld}
                      </Text>
                    )}
                    <Icon name="more-horiz" size={hp('2.7%')} color="#000" />
                  </View>
                </View>
              ))}
          </View>
        }
        { likedNotifications && likedNotifications.length == 0 && 
          <View
            style={{ height: hp('50%'), width: wp('95%') }}
            className="flex justify-center items-center"
          >
            <Text 
                style={{ fontSize: rf(2.2) }}
                className="font-semibold text-gray-500"
                >No Notifications for you !</Text>
          </View>
        }
        { likedNotifications==null && 
          <View
            style={{ height: hp('50%'), width: wp('95%') }}
            className="flex justify-center items-center"
          >
            <Text 
                style={{ fontSize: rf(2.2) }}
                className="font-semibold text-gray-500"
                >Loading !</Text>
          </View>
        }

      </ScrollView>
    </View>
  );
}
