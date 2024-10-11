import { View, Text, ImageBackground, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'

import locationIcon from '../../../assets/locationIcon.png'

export default function ProfileCard({ partner }: any) {

    const [curImg, setCurImg] = useState(0)

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurImg((prev) => (prev + 1) % partner.images.length)
        }, 3000)
        return () => clearInterval(intervalId)
    }, [partner.images])

    function getAge(dob: any) {
        const [day, month, year] = dob.split('/').map(Number);
        const birthDate = new Date(year, month - 1, day);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDifference = today.getMonth() - birthDate.getMonth();
        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }


    return (
        <TouchableOpacity onPress={() => setCurImg((prev) => (prev + 1) % partner.images.length)} className="flex-1 mx-auto overflow-hidden rounded-[30px] w-[90%] h-[75vh]">
            <ImageBackground className="w-full h-full" source={partner.images[curImg].src} resizeMode="cover">
                <View className="flex-1 flex-col justify-between">
                    <View className="p-4 flex flex-row justify-around">
                        {partner.images.map((img: any, index: any) => (
                            <View
                                key={index}
                                className={` h-[12px] rounded-full transition-all ${curImg == index ? "bg-blueText" : "bg-inputBg"}`}
                                style={{ width: `${100 / Math.min(partner.images.length, 6) - 2}%` }}
                            ></View>
                        ))}
                    </View>
                    <LinearGradient
                        className="h-[23%]"
                        colors={['#00000095', 'transparent']}
                        start={{ x: 0, y: 1 }}
                        end={{ x: 0, y: 0 }}
                    >
                        <TouchableOpacity className="flex flex-row items-center gap-2 px-3">
                            <Image className="w-[60px] h-[60px] rounded-full" source={partner.profileImg} />
                            <Text className="font-bold text-[20px] text-white">{partner.name}</Text>
                            <Text className="font-bold text-[20px] text-white">|</Text>
                            <Text className="font-bold text-[20px] text-white">{getAge(partner.dob)}</Text>
                        </TouchableOpacity>
                        <View className="px-5 flex flex-col gap-2 mt-2">
                            <View className="flex flex-row items-center">
                                <Image source={locationIcon} className="mr-2" />
                                <Text className="text-[14px] text-white">
                                    {partner.currLocation}
                                </Text>
                            </View>
                            <Text className="text-[14px] text-inputBg2">{partner.bio}</Text>
                        </View>
                    </LinearGradient>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    )
}