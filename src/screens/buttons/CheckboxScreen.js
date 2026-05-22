import { ScrollView, StyleSheet } from "react-native";

import GooCheckbox from "../../components/checkboxes/GooCheckbox";
import DemoCard from "../../components/common/DemoCard";
import MinimalCheckbox from "../../components/checkboxes/MinimalCheckbox";
import NeumorphicCheckbox from "../../components/checkboxes/NeumorphicCheckbox";
import GradientCheckbox from "../../components/checkboxes/GradientCheckbox";
import SaveToggle from "../../components/checkboxes/SaveToggle";
import HeartToggle from "../../components/checkboxes/HeartToggle";
import ToggleSwitch from "../../components/checkboxes/ToggleSwitch";
import SparkleToggle from "../../components/checkboxes/SparkleToggle";
import DownloadButton from "../../components/checkboxes/DownloadButton";

const CheckboxScreen = () => {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 16 }}>
            <DemoCard title="Goo Checkbox">
                <GooCheckbox />
            </DemoCard>
            <DemoCard title="Minimal Checkbox">
                <MinimalCheckbox />
            </DemoCard>
            <DemoCard title="Neumorphic Checkbox">
                <NeumorphicCheckbox />
            </DemoCard>
            <DemoCard title="Gradient Checkbox">
                <GradientCheckbox />
            </DemoCard>
            <DemoCard title="Save Toggle">
                <SaveToggle />
            </DemoCard>
            <DemoCard title="Heart Toggle">
                <HeartToggle />
            </DemoCard>
            <DemoCard title="Toggle Switch">
                <ToggleSwitch />
            </DemoCard>
            <DemoCard title="Sparkle Toggle">
                <SparkleToggle />
            </DemoCard>
            <DemoCard title="Download Button">
                <DownloadButton />
            </DemoCard>
        </ScrollView>
    )
}
export default CheckboxScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
});