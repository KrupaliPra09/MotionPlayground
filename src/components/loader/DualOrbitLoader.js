import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';

import Svg, { Circle } from 'react-native-svg';

import Animated, {
    useSharedValue,
    useAnimatedProps,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    interpolate,
    Easing,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedView = Animated.createAnimatedComponent(View);

const DualOrbitLoader = () => {
    const rotate = useSharedValue(0);

    useEffect(() => {
        rotate.value = withRepeat(
            withTiming(360, {
                duration: 2000,
                easing: Easing.linear,
            }),
            -1,
            false,
        );
    }, []);

    // ROTATION
    const rotateStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    rotate: `${rotate.value}deg`,
                },
            ],
        };
    });

    // FIRST RING
    const firstCircleProps = useAnimatedProps(() => ({
        strokeDashoffset: interpolate(
            rotate.value,
            [0, 180, 360],
            [50, 625, 50],
        ),
    }));

    // SECOND RING
    const secondCircleProps = useAnimatedProps(() => ({
        strokeDashoffset: interpolate(
            rotate.value,
            [0, 180, 360],
            [-625, -50, -625],
        ),
    }));

    return (
        <View style={styles.container}>
            <AnimatedView
                style={[
                    styles.loaderWrapper,
                    rotateStyle,
                ]}
            >

                {/* FIRST RING */}
                <Svg
                    width={240}
                    height={240}
                    style={styles.absolute}
                >
                    <AnimatedCircle
                        cx="120"
                        cy="120"
                        r="100"
                        fill="none"
                        stroke="#7c57f4"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray="628 628"
                        animatedProps={firstCircleProps}
                    />
                </Svg>

                {/* SECOND RING */}
                <Svg
                    width={240}
                    height={240}
                    style={[
                        styles.absolute,
                        {
                            transform: [{ rotate: '-14deg' }],
                        },
                    ]}
                >
                    <AnimatedCircle
                        cx="120"
                        cy="120"
                        r="100"
                        fill="none"
                        stroke="#bfb2f7"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray="628 628"
                        animatedProps={secondCircleProps}
                    />
                </Svg>

            </AnimatedView>
        </View>
    );
};

export default DualOrbitLoader;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#141218',
        justifyContent: 'center',
        alignItems: 'center',
    },

    loaderWrapper: {
        width: 240,
        height: 240,
        justifyContent: 'center',
        alignItems: 'center',
    },

    absolute: {
        position: 'absolute',
    },
});