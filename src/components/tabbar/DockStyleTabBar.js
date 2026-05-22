import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

const tabs = ['Home', 'Search', 'Music', 'Profile'];

const DockStyleTabBar = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const scales = useRef(
    tabs.map((_, i) => new Animated.Value(i === 0 ? 1.25 : 1)),
  ).current;

  const moveDock = index => {
    setActiveIndex(index);

    scales.forEach((scale, i) => {
      Animated.spring(scale, {
        toValue: i === index ? 1.35 : 1,
        friction: 4,
        tension: 80,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.dockContainer}>
        {tabs.map((tab, index) => {
          const active = activeIndex === index;

          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.9}
              onPress={() => moveDock(index)}>
              <Animated.View
                style={[
                  styles.iconBox,
                  {
                    transform: [{scale: scales[index]}],
                  },
                  active && styles.activeIconBox,
                ]}>
                <Text style={styles.icon}>{tab[0]}</Text>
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
    </View>
  );
};

export default DockStyleTabBar;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#020617',
    paddingBottom: 40,
  },

  dockContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',

    width: 340,
    height: 95,

    backgroundColor: 'rgba(15,23,42,0.92)',

    borderRadius: 32,

    paddingHorizontal: 18,
    paddingBottom: 12,
    paddingTop: 18,

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',

    shadowColor: '#38BDF8',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 12,
  },

  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 20,

    backgroundColor: '#111827',

    justifyContent: 'center',
    alignItems: 'center',

    marginHorizontal: 6,

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },

  activeIconBox: {
    backgroundColor: '#2563EB',

    shadowColor: '#3B82F6',
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 14,
  },

  icon: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
  },

  label: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '600',
  },
});