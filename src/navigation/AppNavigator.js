import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import ButtonsScreen from '../screens/buttons/ButtonsScreen';
import CardScreen from '../screens/buttons/CardScreen';
import TabbarScreen from '../screens/buttons/TabbarScreen';
import LoaderScreen from '../screens/buttons/LoaderScreen';
import CheckboxScreen from '../screens/buttons/CheckboxScreen';
import InputScreen from '../screens/buttons/InputScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0F172A',
          },
          headerTintColor: '#fff',
          contentStyle: {
            backgroundColor: '#0F172A',
          },
        }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Buttons" component={ButtonsScreen} />
        <Stack.Screen name="Cards" component={CardScreen} />
        <Stack.Screen name="Tabbar" component={TabbarScreen} />
        <Stack.Screen name="Loader" component={LoaderScreen} />
        <Stack.Screen name="Checkbox" component={CheckboxScreen} />
        <Stack.Screen name="Input" component={InputScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;