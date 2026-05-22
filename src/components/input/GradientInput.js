import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function GradientInput() {
  const [text, setText] = useState('');

  return (
    <LinearGradient
      colors={['rgb(227, 213, 255)', 'rgb(255, 231, 231)']}
      style={styles.container}
    >
      <View style={styles.inner}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Search.."
          placeholderTextColor="#666"
          style={styles.input}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 210,
    height: 50,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  inner: {
    width: 200,
    height: 40,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  input: {
    fontSize: 13,
    color: '#111',
  },
});