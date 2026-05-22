import React, {useRef, useState} from 'react';
import {View, Text, StyleSheet, Animated, Pressable} from 'react-native';

const ExpandCard = () => {
  const [expanded, setExpanded] = useState(false);

  const animation = useRef(new Animated.Value(0)).current;

  const toggleCard = () => {
    const toValue = expanded ? 0 : 1;

    Animated.timing(animation, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();

    setExpanded(!expanded);
  };

  const cardHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [90, 220], // collapse → expand
  });

  const detailsOpacity = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  const scale = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.03],
  });

  return (
    <Pressable onPress={toggleCard}>
      <Animated.View style={[styles.card, {height: cardHeight, transform: [{scale}]}]}>
        
        {/* Always visible */}
        <Text style={styles.title}>💰 Food Expense</Text>
        <Text style={styles.amount}>₹ 2,400</Text>

        {/* Hidden content */}
        <Animated.View style={{opacity: detailsOpacity, marginTop: 10}}>
          <Text style={styles.detail}>• Paid by: Rahul</Text>
          <Text style={styles.detail}>• Split between: 4 people</Text>
          <Text style={styles.detail}>• You owe: ₹ 600</Text>
          <Text style={styles.detail}>• Status: Pending</Text>
        </Animated.View>

      </Animated.View>
    </Pressable>
  );
};

export default ExpandCard;

const styles = StyleSheet.create({
 card: {
  backgroundColor: '#0D1F1F',
  margin: 10,
  padding: 16,
  borderRadius: 18,
  overflow: 'hidden',
  shadowColor: '#06B6D4',
  shadowOpacity: 0.25,
  shadowRadius: 12,
  elevation: 8,
},
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  amount: {
    color: '#38BDF8',
    marginTop: 5,
    fontSize: 15,
    fontWeight: '600',
  },
  detail: {
    color: '#94A3B8',
    marginTop: 4,
    fontSize: 13,
  },
});