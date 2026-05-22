import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const categories = [
  {
    id: '1',
    title: 'Animated Buttons',
    screen: 'Buttons',
  },
   {
    id: '2',
    title: 'Animated Cards',
    screen: 'Cards',
  },
  {
    id: '3',
    title: 'Animated Tab Bar',
    screen: 'Tabbar',
  },
  {
    id: '4',
    title: 'Animated Loader',
    screen: 'Loader',
  },
  {
    id: '5',
    title: 'Checkbox',
    screen: 'Checkbox',
  },  
  {
    id: '6',
    title: 'Input',
    screen: 'Input',
  },  
];

const HomeScreen = ({navigation}) => {
  const renderItem = ({item}) => {
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => navigation.navigate(item.screen)}>
        <Text style={styles.title}>{item.title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#0F172A',
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default HomeScreen;