import {View, StyleSheet, Text} from "react-native";
import theme from "../theme";

export const RepositoryItem = ({item}) => {

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            borderStyle: 'solid',
            borderColor: 'black',
            borderWidth: 1,
            backgroundColor: theme.colors.secondary,
            padding: 20,
        },
        title: {
            fontWeight: theme.fontWeights.bold
        },
        text: {
            color: theme.colors.textPrimary,
        }
    });

    return (
        <View style={[styles.container]}>
            <Text style={styles.title}>name: {item.fullName} </Text>
            <Text style={styles.text}>description: {item.description}</Text>
            <Text style={styles.text}>language: {item.language}</Text>
            <Text style={styles.text}>forksCount: {item.forksCount}</Text>
            <Text style={styles.text}>ratingAverage: {item.ratingAverage}</Text>
            <Text style={styles.text}>review count: {item.reviewCount}</Text>
        </View>
    )
}
