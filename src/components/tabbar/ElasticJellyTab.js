import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

const tabs = ['Home', 'Search', 'Like', 'Profile'];

const ElasticJellyTab = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const translateX = useRef(new Animated.Value(0)).current;
  const scaleX = useRef(new Animated.Value(1)).current;
  const scaleY = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  const TAB_WIDTH = 82;

  const animateTab = index => {
    setActiveIndex(index);

    Animated.parallel([
      // Slide animation
      Animated.spring(translateX, {
        toValue: index * TAB_WIDTH,
        friction: 6,
        tension: 90,
        useNativeDriver: true,
      }),

      // Jelly squash + stretch
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleX, {
            toValue: 1.5,
            duration: 140,
            useNativeDriver: true,
          }),

          Animated.timing(scaleY, {
            toValue: 0.7,
            duration: 140,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.timing(scaleX, {
            toValue: 0.85,
            duration: 120,
            useNativeDriver: true,
          }),

          Animated.timing(scaleY, {
            toValue: 1.25,
            duration: 120,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.spring(scaleX, {
            toValue: 1,
            friction: 4,
            useNativeDriver: true,
          }),

          Animated.spring(scaleY, {
            toValue: 1,
            friction: 4,
            useNativeDriver: true,
          }),
        ]),
      ]),

      // Small wobble
      Animated.sequence([
        Animated.timing(rotate, {
          toValue: 1,
          duration: 120,
          useNativeDriver: true,
        }),

        Animated.timing(rotate, {
          toValue: -1,
          duration: 120,
          useNativeDriver: true,
        }),

        Animated.spring(rotate, {
          toValue: 0,
          friction: 4,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  const rotateInterpolate = rotate.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-8deg', '8deg'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {/* Jelly Bubble */}
        <Animated.View
          style={[
            styles.jellyBubble,
            {
              transform: [
                {translateX},
                {scaleX},
                {scaleY},
                {rotate: rotateInterpolate},
                {translateY: -12},
              ],
            },
          ]}
        />

        {tabs.map((tab, index) => {
          const active = activeIndex === index;

          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.9}
              style={styles.tabButton}
              onPress={() => animateTab(index)}>
              <Text
                style={[
                  styles.tabText,
                  {
                    color: active ? '#fff' : '#64748B',
                    fontSize: active ? 16 : 14,
                  },
                ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default ElasticJellyTab;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabBar: {
    width: 330,
    height: 90,
    backgroundColor: '#0F172A',
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 12,
  },

  jellyBubble: {
    position: 'absolute',
    left: 7,
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor: '#2563EB',

    shadowColor: '#3B82F6',
    shadowOpacity: 0.9,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 20,
  },

  tabButton: {
    width: 82,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  tabText: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});