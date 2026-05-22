// ProgressPercentageLoader.js

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';

const ProgressPercentageLoader = () => {
  const progress = useRef(new Animated.Value(0)).current;

  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 100,
      duration: 10000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    const listener = progress.addListener(({ value }) => {
      setPercentage(Math.floor(value));
    });

    return () => {
      progress.removeListener(listener);
    };
  }, []);

  const widthInterpolation = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.loader}>

        {/* FILL */}
        <Animated.View
          style={[
            styles.fill,
            {
              width: widthInterpolation,
            },
          ]}
        />

        {/* TEXT */}
        <View style={styles.textWrapper}>
          <Text style={styles.text}>
            {percentage}%
          </Text>
        </View>

      </View>
    </View>
  );
};

export default ProgressPercentageLoader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141218',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loader: {
    width: 200,
    height: 32,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#ffffff',
    overflow: 'hidden',
    position: 'relative',
  },

  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgb(223, 60, 60)',
  },

  textWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    fontSize: 18,
    fontWeight: '600',
    color: 'cyan',
  },
});