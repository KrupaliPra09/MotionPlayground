import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const tabs = ['Home', 'Search', 'Likes', 'Profile'];

const ExpandableTabBar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const animatedWidth = useRef(
    tabs.map((_, i) => new Animated.Value(i === 0 ? 120 : 65)),
  ).current;

  const onPressTab = index => {
    setActiveIndex(index);

    animatedWidth.forEach((anim, i) => {
      Animated.spring(anim, {
        toValue: i === index ? 120 : 65,
        friction: 6,
        tension: 80,
        useNativeDriver: false,
      }).start();
    });
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => {
        const active = activeIndex === index;

        return (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            onPress={() => onPressTab(index)}>
            <Animated.View
              style={[
                styles.tab,
                {
                  width: animatedWidth[index],
                },
                active && styles.activeTab,
              ]}>
              <View
                style={[
                  styles.iconBox,
                  active && styles.activeIconBox,
                ]}>
                <Text
                  style={[
                    styles.icon,
                    {
                      color: active ? '#fff' : '#94A3B8',
                    },
                  ]}>
                  {tab[0]}
                </Text>
              </View>

              {active && (
                <Text style={styles.label}>
                  {tab}
                </Text>
              )}
            </Animated.View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default ExpandableTabBar;

const styles = StyleSheet.create({
  container: {
    width: 360,
    height: 90,
    backgroundColor: '#0F172A',

    borderRadius: 30,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',

    paddingHorizontal: 10,

    alignSelf: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
  },

  tab: {
    height: 58,

    backgroundColor: '#111827',

    borderRadius: 22,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    overflow: 'hidden',
  },

  activeTab: {
    backgroundColor: '#2563EB',

    shadowColor: '#3B82F6',
    shadowOpacity: 0.7,
    shadowRadius: 15,
    elevation: 10,
  },

  iconBox: {
    width: 42,
    height: 42,

    borderRadius: 14,

    justifyContent: 'center',
    alignItems: 'center',
  },

  activeIconBox: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },

  icon: {
    fontSize: 20,
    fontWeight: '900',
  },

  label: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',

    marginLeft: 8,
    marginRight: 14,
  },
});