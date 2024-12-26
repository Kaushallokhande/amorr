import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, Image} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useNavigation} from '@react-navigation/native';
import gameImage from '../../../assets/userIcon.jpeg';
import TaskHeader from '../../components/Tasks/TaskHeader.tsx';
import TaskTabs from '../../components/Tasks/TaskTabs.tsx';

const gamesData = [
  {
    id: '1',
    title: 'Desert Island',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '2',
    title: 'Game 2',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '3',
    title: 'Game 3',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '4',
    title: 'Game 4',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '5',
    title: 'Game 5',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
];

const tasksData = [
  {
    id: '1',
    title: 'Deep Dive',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '2',
    title: 'Task 2',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '3',
    title: 'Task 3',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '4',
    title: 'Task 4',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
  {
    id: '5',
    title: 'Task 5',
    description: 'Lorem Ipsum Dolor Sit Amet,Consectetur Adipisicing Elit.',
  },
];
const GamePage = ({route}) => {
  const {chatId, curProfile} = route.params;
  const navigation = useNavigation();
  const [activeTabFlag, setActiveTabFlag] = useState('Games');
  const handleValueFromChild = currentTab => {
    setActiveTabFlag(currentTab);
  };
  const renderGameItem = ({item}) => (
    <TouchableOpacity
      // onPress={() =>
      //   navigation.navigate('DirectMessagePage', {
      //     chatId: chatId,
      //     curProfile: curProfile,
      //     isTaskRequestVisible: true,
      //   })
      // }
      onPress={() => navigation.navigate('BasketBallGame')}
      className="bg-white rounded-2xl p-4 shadow-md w-[45%] mx-2 mb-4 border border-gray-300">
      <Image
        source={gameImage}
        className="h-20 w-full rounded-lg mb-4 bg-gray-300"
      />
      <Text className="text-lg font-semibold text-black text-center">
        {item.title}
      </Text>
      <Text className="text-xs text-gray-600 text-center">
        {item.description}
      </Text>
    </TouchableOpacity>
  );
  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <TaskHeader title={'Strength Your Bond'} navBackTo={'TaskOverview'} />

      {/* Tabs */}
      <TaskTabs
        tab1={'Games'}
        tab2={'Tasks'}
        sendValueToParent={handleValueFromChild}
      />

      {/* Game Cards */}
      <FlatList
        data={activeTabFlag === 'Games' ? gamesData : tasksData}
        keyExtractor={item => item.id}
        renderItem={renderGameItem}
        numColumns={2}
        contentContainerStyle={{justifyContent: 'center'}}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default GamePage;
