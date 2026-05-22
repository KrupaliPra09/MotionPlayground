import React, {useRef} from 'react';
import {View, Text, StyleSheet, Animated, Pressable} from 'react-native';

const ZoomCard = () => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 1.50, // 👈 zoom in
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
      <Animated.View style={[styles.card, {transform: [{scale}]}]}>
        <Text style={styles.title}>Zoom Card</Text>
        <Text style={styles.desc}>Tap to see smooth zoom effect</Text>
      </Animated.View>
    </Pressable>
  );
};

export default ZoomCard;

const styles = StyleSheet.create({
 card: {
  backgroundColor: '#13111C',
  padding: 20,
  borderRadius: 18,
  margin: 10,
  shadowColor: '#A855F7',
  shadowOpacity: 0.35,
  shadowRadius: 14,
  elevation: 8,
},
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  desc: {
    color: '#94A3B8',
    marginTop: 5,
  },
});