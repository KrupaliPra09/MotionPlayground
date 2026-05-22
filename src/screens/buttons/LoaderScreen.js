import { ScrollView, StyleSheet } from "react-native"
import DemoCard from "../../components/common/DemoCard"
import StairBounceLoader from "../../components/loader/StairBounceLoader"
import QuantumLoader from "../../components/loader/QuantumLoader"
import NeumorphicGradientRingLoader from "../../components/loader/NeumorphicGradientRingLoader"
import AuraRingLoader from "../../components/loader/AuraRingLoader"
import RadialPulseLoader from "../../components/loader/RadialPulseLoader"
import OrbitRingsLoader from "../../components/loader/OrbitRingsLoader"
import AudioWaveLoader from "../../components/loader/AudioWaveLoader"
import WifiSignalLoader from "../../components/loader/WifiSignalLoader"
import DualOrbitLoader from "../../components/loader/DualOrbitLoader"
import ProgressPercentageLoader from "../../components/loader/ProgressPercentageLoader"
import NeonOrbitalLoader from "../../components/loader/NeonOrbitalLoader"

const LoaderScreen = () => {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 16 }}>
            <DemoCard title="Stair Bounce Loader">
                <StairBounceLoader />
            </DemoCard>

            <DemoCard title="Quantum Loader">
                <QuantumLoader />
            </DemoCard>
            <DemoCard title="Neumorphic Gradient Ring Loader">
                <NeumorphicGradientRingLoader />
            </DemoCard>
            <DemoCard title="Aura Ring Loader">
                <AuraRingLoader />
            </DemoCard>
            <DemoCard title="Radial Pulse Loader">
                <RadialPulseLoader />
            </DemoCard>
            <DemoCard title="Orbit Rings Loader">
                <OrbitRingsLoader />
            </DemoCard>
            <DemoCard title="Audio Wave Loader">
                <AudioWaveLoader />
            </DemoCard>
            <DemoCard title="Wifi Signal Loader">
                <WifiSignalLoader />
            </DemoCard>
            <DemoCard title="Dual Orbit Loader">
                <DualOrbitLoader />
            </DemoCard>
            <DemoCard title="Progress Percentage Loader">
                <ProgressPercentageLoader />
            </DemoCard>
            <DemoCard title="Neon Orbital Loader">
                <NeonOrbitalLoader />
            </DemoCard>
        </ScrollView>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
});

export default LoaderScreen