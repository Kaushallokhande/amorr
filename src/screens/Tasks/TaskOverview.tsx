// TaskOverview.tsx
import React from "react";
import { View, Text, TextInput, ScrollView, Image, TouchableOpacity } from "react-native";
import { styled } from "nativewind";
import HumsafarCard from "../../components/Tasks/HumsafarCard.tsx";
import InProgressCard from "../../components/Tasks/InProgressCard.tsx";
import GreetingCard from "../../components/Tasks/GreetingCard.tsx";
import testImage from '../../../assets/Female.png';
import Navbar from '../../components/Navbar';
import { useNavigation } from '@react-navigation/native';

const TaskOverview = () => {
  const navigation = useNavigation();
  const InProgressUserData = [
      {
          item:1,
          name:"Ananya",
          image:"../../../assets/Female.png",
          description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      },
      {
          item:2,
          name:"Ananya",
          image:"../../../assets/Female.png",
          description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      },
     {
         item:3,
         name:"Ananya",
         image:"../../../assets/Female.png",
         description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."
     },
  ];
  return (
    <View className="flex-1">
    <Navbar navigation={navigation}/>
    <ScrollView className="flex-1 bg-white">
      {/* Search Bar and Filter Icon */}
      <View className="flex-row items-center justify-between p-4">
        <TextInput
          placeholder="Search Something..."
          placeholderTextColor="#878A93"
          className="flex-1 bg-white rounded-full px-4 py-2 border-2 border-[#878A93]"
        />
      </View>

      {/* Greeting Section */}
      <GreetingCard
        userName={"Ayush"} tasksDone={1} totalTasks={10} navigateTo={"TodayTask"}
      />

      {/* In Progress Section */}
      <Text className="text-black text-m font-bold mt-6 px-4">In progress</Text>
      <ScrollView horizontal className="flex-row mt-4 px-4">
        {InProgressUserData.map((inProgressUser) => (
          <InProgressCard
            item={inProgressUser.item}
            name={inProgressUser.name}
            currImage={require("../../../assets/Female.png")}
            description={inProgressUser.description} />
        ))}
      </ScrollView>

      {/* Your Top Humsafars Section */}
      <Text className="text-black text-m font-bold mt-6 px-4">Your Top Humsafars</Text>
      <HumsafarCard
        name={"Ananya Pandey"}
        age={20}
        location={"Kanpur, Uttar Pradesh"}
        description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit."}
        image={testImage}
        taskProgress={40}
        em1={"❤️"} em2={"🤬"} em3={"🕒"}
      />
      <HumsafarCard
        name={"Shraddha Kapoor"}
        age={19}
        location={"Kanpur, Uttar Pradesh"}
        description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit."}
        image={testImage}
        taskProgress={80}
        em1={"❤️"} em2={"🤬"} em3={"🕒"}
      />
      <HumsafarCard
        name={"Kriti Sanon"}
        age={22}
        location={"Kanpur, Uttar Pradesh"}
        description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit."}
        image={testImage}
        taskProgress={60}
        em1={"❤️"} em2={"🤬"} em3={"🕒"}
      />
      <View className="mb-20"></View>
    </ScrollView>
    </View>
  );
};

export default TaskOverview;
