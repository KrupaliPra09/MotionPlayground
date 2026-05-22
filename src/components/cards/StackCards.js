import React, {useState, useRef} from 'react';
import {View, Text, StyleSheet, Animated, Pressable} from 'react-native';

const DATA = [
  {id: 1, title: 'Comment Card 1', desc: 'First animated card', color: '#6C63FF'},   // Purple
  {id: 2, title: 'Comment Card 2', desc: 'Second animated card', color: '#FF6584'},  // Pink
  {id: 3, title: 'Comment Card 3', desc: 'Third animated card', color: '#43C6AC'},   // Teal
  {id: 4, title: 'Comment Card 4', desc: 'Fourth animated card', color: '#F7971E'},  // Orange
];

export default function StackCards() {
  const [index, setIndex] = useState(0);
  const anim = useRef(new Animated.Value(0)).current;

  const nextCard = () => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      anim.setValue(0);
      setIndex(prev => (prev + 1) % DATA.length);
    });
  };

  const current = DATA[index];
  const next = DATA[(index + 1) % DATA.length];

  const scale = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.92],
  });

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -80],
  });

  return (
    <View style={styles.container}>
      <Pressable onPress={nextCard}>
        <View style={styles.cardStack}>

          {/* Back Card */}
          <Animated.View style={[styles.card, styles.backCard, {backgroundColor: next.color}]}>
            <Text style={styles.title}>{next.title}</Text>
            <Text style={styles.desc}>{next.desc}</Text>
          </Animated.View>

          {/* Front Card */}
          <Animated.View
            style={[
              styles.card,
              styles.frontCard,
              {
                backgroundColor: current.color,
                transform: [{scale}, {translateY}],
              },
            ]}>
            <Text style={styles.title}>{current.title}</Text>
            <Text style={styles.desc}>{current.desc}</Text>
          </Animated.View>

        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1220',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardStack: {
    width: 300,
    height: 160,
  },

  card: {
    width: 300,
    height: 140,        // ✅ Fixed height — same for all cards
    padding: 20,
    borderRadius: 20,   // ✅ Same border radius for all cards
    position: 'absolute',
  },

  frontCard: {
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },

  backCard: {
    top: 8,
    opacity: 0.7,
    transform: [{scale: 0.95}],
  },

  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  desc: {
    color: 'rgba(255,255,255,0.75)',
    marginTop: 10,
  },
});