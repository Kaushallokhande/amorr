import { View, Text } from 'react-native'
import React from 'react'
import InterestSection from '../../../components/InterestSection/InterestSection'
import { ScrollView } from 'react-native-gesture-handler'
import AuthButton from '../../../components/AuthButton'

export default function KnowYouBetter({ navigation }: any) {

    const interestDemo = [
        {
            interestCategory: "Do you own a pet?",
            interests: ["😺 Yes, Cat", "🐶 Yes, Dog", "🐰 Yes, Other", "🦖 Yes, Exotic Pets", "🐾 Yes, Both", "🚫 No"]
        },
        {
            interestCategory: "Could you please specify your religion?",
            interests: ["✝️ Christianity", "🕉️ Hinduism", "🕌 Islam", "🌟 Prefer Not To Say", "🚫 Atheist", "🌏 Other"]
        },
        {
            interestCategory: "Do you own a pet?",
            interests: ["😺 Yes, Cat", "🐶 Yes, Dog", "🐰 Yes, Other", "🦖 Yes, Exotic Pets", "🐾 Yes, Both", "🚫 No"]
        },
        {
            interestCategory: "Could you please specify your religion?",
            interests: ["✝️ Christianity", "🕉️ Hinduism", "🕌 Islam", "🌟 Prefer Not To Say", "🚫 Atheist", "🌏 Other"]
        },
        {
            interestCategory: "Do you own a pet?",
            interests: ["😺 Yes, Cat", "🐶 Yes, Dog", "🐰 Yes, Other", "🦖 Yes, Exotic Pets", "🐾 Yes, Both", "🚫 No"]
        },
        {
            interestCategory: "Could you please specify your religion?",
            interests: ["✝️ Christianity", "🕉️ Hinduism", "🕌 Islam", "🌟 Prefer Not To Say", "🚫 Atheist", "🌏 Other"]
        },
        {
            interestCategory: "Do you own a pet?",
            interests: ["😺 Yes, Cat", "🐶 Yes, Dog", "🐰 Yes, Other", "🦖 Yes, Exotic Pets", "🐾 Yes, Both", "🚫 No"]
        },
        {
            interestCategory: "Could you please specify your religion?",
            interests: ["✝️ Christianity", "🕉️ Hinduism", "🕌 Islam", "🌟 Prefer Not To Say", "🚫 Atheist", "🌏 Other"]
        },
    ]


    return (
        <View className="h-full flex-1 py-[50px]">
            <View className="mt-[50px]">
                <Text
                    style={{ fontFamily: 'Satoshi' }}
                    className="text-[40px] font-bold text-center text-gray-800">
                    Know You Better
                </Text>
                <Text className="text-center text-defaultText ml-14 p-2 w-[70%]">
                    Please select two or more to proceed.
                </Text>
            </View>
            <ScrollView>
                {/* <InterestSection interestCategory="Do you own a pet?" interests={["😺 Yes, Cat", "🐶 Yes, Dog", "🐰 Yes, Other", "🦖 Yes, Exotic Pets", "🐾 Yes, Both", "🚫 No"]} />
                <InterestSection interestCategory="Do you own a pet?" interests={["😺 Yes, Cat", "🐶 Yes, Dog", "🐰 Yes, Other", "🦖 Yes, Exotic Pets", "🐾 Yes, Both", "🚫 No"]} /> */}

                {interestDemo.map((interest: any, index: any) => (
                    <InterestSection key={index} interestCategory={interest.interestCategory} interests={interest.interests} />
                ))}
            </ScrollView>
            {/* <View> */}
                <View className="w-[90%] mx-auto p-4">
                    <AuthButton btnLabel="Continue" navTo="Otp" navigation={navigation} />
                </View>
            {/* </View> */}
        </View>
    )
}