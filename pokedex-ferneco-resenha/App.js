import { StyleSheet, Text, View } from 'react-native';
import Temporadas from './telas/Temporadas'
import Pesquisa from './telas/Pesquisa'
import Tipos from './telas/Tipos'

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator initialRouteName="Temporadas">
        <Tab.Screen name="Temporadas" component={Temporadas} />
        <Tab.Screen name = "Pesquisa" component={Pesquisa} />
        <Tab.Screen name = "Tipos" component={Tipos}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

