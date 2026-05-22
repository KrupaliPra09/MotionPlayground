import React, {useRef, useState} from 'react';
import {View, Text, StyleSheet, Animated, Pressable} from 'react-native';

const SpreadCards = () => {
  const [open, setOpen] = useState(false);

  const anim = useRef(new Animated.Value(0)).current;

  const toggle = () => {
    const toValue = open ? 0 : 1;

    Animated.timing(anim, {
      toValue,
      duration: 450,
      useNativeDriver: true,
    }).start();

    setOpen(!open);
  };

  const cardStyle = (index) => {
    const rotateZ = anim.interpolate({
      inputRange: [0, 1],
      outputRange: [
        '-31deg',
        `${index * 10 - 15}deg`, // spread angle
      ],
    });

    const translateX = anim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, index * 35],
    });

    const translateY = anim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -index * 8],
    });

    return {
      transform: [
        {perspective: 1000},
        {rotateZ},
        {translateX},
        {translateY},
      ],
    };
  };

  const cards = [
    {title: 'A', color: '#60A5FA'},
    {title: 'K', color: '#F87171'},
    {title: 'Q', color: '#34D399'},
    {title: 'J', color: '#FBBF24'},
  ];

  return (
    <Pressable onPress={toggle} style={styles.container}>
      <View style={styles.stack}>
        {cards.map((c, i) => (
          <Animated.View
            key={i}
            style={[
              styles.card,
              {backgroundColor: c.color},
              cardStyle(i),
            ]}>
            <Text style={styles.text}>{c.title}</Text>
          </Animated.View>
        ))}
      </View>

      <Text style={styles.label}>
        {open ? 'COLLAPSE' : 'CLICK TO SPREAD'}
      </Text>
    </Pressable>
  );
};

export default SpreadCards;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  stack: {
    width: 200,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    position: 'absolute',
    width: 160,
    height: 220,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },

  text: {
    fontSize: 40,
    fontWeight: '800',
    color: '#fff',
  },

  label: {
    marginTop: 40,
    color: '#94A3B8',
    fontSize: 14,
  },
});