import React, {useRef, useState} from 'react';
import {View, Text, StyleSheet, Animated, Pressable} from 'react-native';

const FlipCard = () => {
  const flip = useRef(new Animated.Value(0)).current;
  const [flipped, setFlipped] = useState(false);

  const flipCard = () => {
    const toValue = flipped ? 0 : 1;

    Animated.timing(flip, {
      toValue,
      duration: 600,
      useNativeDriver: true,
    }).start();

    setFlipped(!flipped);
  };

  const frontRotate = flip.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backRotate = flip.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <Pressable onPress={flipCard} style={styles.container}>
      
      {/* FRONT */}
      <Animated.View
        style={[
          styles.card,
          styles.front,
          {transform: [{perspective: 1000}, {rotateY: frontRotate}]},
        ]}>
        <Text style={styles.title}>Aqua Card 💧</Text>
        <Text style={styles.text}>
          Hello, Click to flip and watch me shine!
        </Text>
      </Animated.View>

      {/* BACK */}
      <Animated.View
        style={[
          styles.card,
          styles.back,
          {transform: [{perspective: 1000}, {rotateY: backRotate}]},
        ]}>
        <Text style={styles.title}>✨ Back Side</Text>
        <Text style={styles.text}>
          "You can flip me all day"
        </Text>
      </Animated.View>

    </Pressable>
  );
};

export default FlipCard;

const styles = StyleSheet.create({
  container: {
    width: 320,
    height: 200,
  },

  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 14,
    padding: 18,
    backfaceVisibility: 'hidden',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },

  front: {
    backgroundColor: '#28417aff',
  },

  back: {
    backgroundColor: '#3a5d77ff',
  },

  title: {
    color: '#38BDF8',
    fontSize: 18,
    fontWeight: '700',
  },

  text: {
    marginTop: 10,
    color: '#94A3B8',
    fontSize: 14,
  },
});