import {Pressable, StyleSheet, Text} from "react-native";
import theme from "../theme";

const styles = StyleSheet.create({
    tab: {
        color: theme.colors.textPrimary,
        fontSize: theme.fontSizes.body,
        fontFamily: theme.fonts.main,
        fontWeight: theme.fontWeights.bold,
    },
});

export function AppBarTab({text, onPress}) {

    return (
        <Pressable onPress={onPress}>
            <Text style={styles.tab}>{text}</Text>
        </Pressable>
    )
}