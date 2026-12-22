import {Pressable, StyleSheet} from "react-native";
import Text from './Text'
import theme from "../theme";

const styles = StyleSheet.create({
    tab: {
        color: theme.colors.tabTextColor,
        fontSize: theme.fontSizes.body,
        fontFamily: theme.fonts.main,
        fontWeight: theme.fontWeights.bold,
    },
});

export function AppBarTab({text}) {

    return (
        <Text fontSize={'subHeading'} style={styles.tab}>{text}</Text>
    )
}