import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const tabs = ['Home', 'Search', 'Likes', 'Profile'];

const CurvedAnimatedTabBar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const translateX = useRef(new Animated.Value(0)).current;

  const TAB_WIDTH = 85;

  const onPressTab = index => {
    setActiveIndex(index);

    Animated.spring(translateX, {
      toValue: index * TAB_WIDTH,
      useNativeDriver: true,
      friction: 8,
      tension: 80,
    }).start();
  };

  return (
    <View style={styles.container}>
      {/* Curved Floating Indicator */}
      <Animated.View
        style={[
          styles.curvedIndicator,
          {
            transform: [{translateX}],
          },
        ]}>
        <View style={styles.innerGlow} />
      </Animated.View>

      {/* Tabs */}
      {tabs.map((tab, index) => {
        const active = activeIndex === index;

        return (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            style={styles.tabButton}
            onPress={() => onPressTab(index)}>
            <Animated.View
              style={[
                styles.iconContainer,
                active && styles.activeIconContainer,
              ]}>
              <Text
                style={[
                  styles.icon,
                  {
                    color: active ? '#fff' : '#64748B',
                  },
                ]}>
                {tab[0]}
              </Text>
            </Animated.View>

            <Text
              style={[
                styles.label,
                {
                  color: active ? '#fff' : '#94A3B8',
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

export default CurvedAnimatedTabBar;

const styles = StyleSheet.create({
  container: {
    width: 340,
    height: 95,
    backgroundColor: '#0F172A',
    borderRadius: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    position: 'relative',
    alignSelf: 'center',
    overflow: 'hidden',

    shadowColor: '#2563EB',
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
  },

  curvedIndicator: {
    position: 'absolute',
    width: 85,
    height: 75,
    backgroundColor: '#2563EB',
    borderRadius: 28,
    top: 10,
    left: 0,

    shadowColor: '#3B82F6',
    shadowOpacity: 0.9,
    shadowRadius: 25,
    elevation: 12,

    justifyContent: 'center',
    alignItems: 'center',
  },

  innerGlow: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },

  tabButton: {
    width: 85,
    height: 95,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },

  activeIconContainer: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },

  icon: {
    fontSize: 20,
    fontWeight: '800',
  },

  label: {
    fontSize: 12,
    fontWeight: '600',
  },
});