import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const tabs = ['Home', 'Search', 'Likes', 'Profile'];

const SlidingPillTabBar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const translateX = useRef(new Animated.Value(0)).current;

  const TAB_WIDTH = 80;

  const handlePress = index => {
    setActiveIndex(index);

    Animated.spring(translateX, {
      toValue: index * TAB_WIDTH,
      useNativeDriver: true,
      friction: 8,
      tension: 70,
    }).start();
  };

  return (
    <View style={styles.wrapper}>
      {/* Sliding Pill */}
      <Animated.View
        style={[
          styles.pill,
          {
            transform: [{translateX}],
          },
        ]}
      />

      {tabs.map((tab, index) => {
        const isActive = activeIndex === index;

        return (
          <TouchableOpacity
            key={index}
            activeOpacity={0.8}
            style={styles.tab}
            onPress={() => handlePress(index)}>
            <Text
              style={[
                styles.text,
                {
                  color: isActive ? '#fff' : '#94A3B8',
                  fontWeight: isActive ? '700' : '500',
                },
              ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default SlidingPillTabBar;

const styles = StyleSheet.create({
  wrapper: {
    width: 320,
    height: 70,
    backgroundColor: '#0F172A',
    borderRadius: 40,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    alignSelf: 'center',

    shadowColor: '#3B82F6',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },

  pill: {
    position: 'absolute',
    width: 80,
    height: 56,
    backgroundColor: '#2563EB',
    borderRadius: 30,
    left: 0,
    top: 7,

    shadowColor: '#2563EB',
    shadowOpacity: 0.9,
    shadowRadius: 15,
    elevation: 8,
  },

  tab: {
    width: 80,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },

  text: {
    fontSize: 15,
  },
});