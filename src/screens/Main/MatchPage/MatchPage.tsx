import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import Navbar from '../../../components/Navbar';
import TopBar from '../../../components/MatchPage/TopBar';
import ProfileCard from '../../../components/MatchPage/ProfileCard';

import userIcon from '../../../../assets/AyushProfile.png';
import partnerImg1 from '../../../../assets/partner1.jpeg';
import partnerImg2 from '../../../../assets/partner2.jpg';
import partnerImg3 from '../../../../assets/partner3.jpg';

const MatchPage = ({ navigation }: any) => {

    const partners = [
        {
            _id: "6714ea297edf4246c3e6f4cb",
            name: "Ayush Awasthi 1",
            profileImg: userIcon,
            dob: "23/08/2004",
            currLocation: "Lucknow, Uttar Pradesh",
            bio: "I am the guy who is gonna fucking develop this app within next two weeks till its full.",
            images: [
                {
                    label: "one",
                    src: partnerImg1
                },
                {
                    label: "two",
                    src: partnerImg2
                },
                {
                    label: "three",
                    src: partnerImg3
                },
            ]
        },
        {
            _id: "671914294ee9dba567597df3",
            name: "Ayush",
            profileImg: userIcon,
            dob: "23/08/2004",
            currLocation: "Lucknow, Uttar Pradesh",
            bio: "I am the guy who is gonna fucking develop this app within next two weeks till its full.",
            images: [
                {
                    label: "one",
                    src: partnerImg1
                },
                {
                    label: "two",
                    src: partnerImg2
                },
                {
                    label: "three",
                    src: partnerImg3
                },
            ]
        },
    ]


    return (
        <View className="flex-1">
            <Navbar navigation={navigation} />
            <TopBar profileImg={userIcon} />
            <ScrollView>
                {partners.map((partner: any, index: any) => (
                    <View key={index} className={`${partners.length > 1 && "mb-[20px]"}`}>
                        <ProfileCard partner={partner} navigation={navigation} />
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

export default MatchPage;