import {View, StyleSheet} from "react-native";
import Text from '../Text';
import theme from "../../theme";

export function LanguageBar({language}) {
    if (!language) return null;

    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            flexDirection: 'row',
            backgroundColor: theme.colors.secondary,
            margin: 'auto',
            padding: 5,
        },
    })

    return (
        <View style={styles.container}>
            <Text fontWeight={'bold'}>{language}</Text>
        </View>
    )
}