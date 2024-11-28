import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

const TaskTabs = ({ tab1, tab2, sendValueToParent }) => {
  const [activeTabFlag, setActiveTabFlag] = useState(tab1);

  const onTabChange = (tab) => {
    setActiveTabFlag(tab);
    sendValueToParent(tab);
  };

  return (
    <View className="flex-row justify-center items-center py-4 bg-white border-b border-gray-300 mb-5">
      <View className="flex flex-row border-2 border-purple-600 rounded-2xl">
      <TouchableOpacity
              onPress={() => onTabChange(tab1)}
              className={`px-8 py-2 rounded-xl ${
                activeTabFlag === tab1 ? "bg-purple-600" : "bg-white"
              }`}
            >
              <Text
                className={`font-semibold ${
                  activeTabFlag === tab1 ? "text-white" : "text-purple-600"
                }`}
              >
                {tab1}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onTabChange(tab2)}
              className={`px-8 py-2 rounded-xl ml-2 ${
                activeTabFlag === tab2 ? "bg-purple-600" : "bg-white"
              }`}
            >
              <Text
                className={`font-semibold ${
                  activeTabFlag === tab2 ? "text-white" : "text-purple-600"
                }`}
              >
                {tab2}
              </Text>
            </TouchableOpacity>
      </View>

    </View>
  );
};

export default TaskTabs;
