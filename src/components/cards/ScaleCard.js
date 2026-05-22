import React, {useRef} from 'react';
import {View, Text, StyleSheet, Animated, Pressable} from 'react-native';

const ScaleCard = () => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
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
        <Text style={styles.title}>Scale Card</Text>
        <Text style={styles.desc}>Smooth press animation</Text>
      </Animated.View>
    </Pressable>
  );
};

export default ScaleCard;

const styles = StyleSheet.create({
 card: {
  backgroundColor: '#2CA870',
  padding: 20,
  borderRadius: 18,
  margin: 10,

  shadowColor: '#ffffffff',
  shadowOpacity: 0.25,
  shadowRadius: 18,
  shadowOffset: {width: 0, height: 8},

  elevation: 10,

  // 🌟 subtle border for better definition
  borderWidth: 1,
  borderColor: '#1F2A44',
},
  title: {color: '#211d1dff', fontSize: 18, fontWeight: '700'},
  desc: {color: '#2a3441ff', marginTop: 5},
});