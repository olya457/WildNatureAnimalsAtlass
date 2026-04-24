import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LearnScreen from '../screens/Learn/LearnScreen';
import LearnAnimalDetailScreen from '../screens/Learn/AnimalDetailScreen';
import BiomesScreen from '../screens/Biomes/BiomesScreen';
import BiomeDetailScreen from '../screens/Biomes/BiomeDetailScreen';
import BiomeAnimalDetailScreen from '../screens/Learn/AnimalDetailScreen';
import GlossaryScreen from '../screens/Glossary/GlossaryScreen';
import QuizScreen from '../screens/Quiz/QuizScreen';
import MyLibraryScreen from '../screens/Library/MyLibraryScreen';
import BottomNav from '../components/BottomNav/BottomNav';
import {
  BiomesStackParamList,
  LearnStackParamList,
  MainTabParamList,
} from '../types';

const Tab = createBottomTabNavigator<MainTabParamList>();
const LearnStack = createNativeStackNavigator<LearnStackParamList>();
const BiomesStack = createNativeStackNavigator<BiomesStackParamList>();

const LearnNavigator = () => (
  <LearnStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <LearnStack.Screen name="LearnList" component={LearnScreen} />
    <LearnStack.Screen name="AnimalDetail" component={LearnAnimalDetailScreen} />
  </LearnStack.Navigator>
);

const BiomesNavigator = () => (
  <BiomesStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <BiomesStack.Screen name="BiomesList" component={BiomesScreen} />
    <BiomesStack.Screen name="BiomeDetail" component={BiomeDetailScreen} />
    <BiomesStack.Screen name="BiomeAnimalDetail" component={BiomeAnimalDetailScreen} />
  </BiomesStack.Navigator>
);

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={props => <BottomNav {...props} />}
      screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Learn" component={LearnNavigator} />
      <Tab.Screen name="Biomes" component={BiomesNavigator} />
      <Tab.Screen name="Glossary" component={GlossaryScreen} />
      <Tab.Screen name="Quiz" component={QuizScreen} />
      <Tab.Screen name="Library" component={MyLibraryScreen} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
