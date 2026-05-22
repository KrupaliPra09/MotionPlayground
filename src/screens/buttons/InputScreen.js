import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import DemoCard from '../../components/common/DemoCard';
import AnimatedInput from '../../components/input/AnimatedInput';
import GradientInput from '../../components/input/GradientInput';
import GlowSearch from '../../components/input/GlowSearch';
import GlitchInput from '../../components/input/GlitchInput';
import GooeySearch from '../../components/input/GooeySearch';

export default function InputScreen() {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 16 }}>
            <DemoCard title="Basic Animated Input">
                <AnimatedInput />
            </DemoCard>
            <DemoCard title="Gradient Input">
                <GradientInput />
            </DemoCard>
            <DemoCard title="Glow Search">
                <GlowSearch />
            </DemoCard>
            <DemoCard title="Glitch Input">
                <GlitchInput />
            </DemoCard>
            <DemoCard title="Gooey Search">
                <GooeySearch />
            </DemoCard>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
});