import {Text, View, StyleSheet} from "react-native";

export const RepositoryItem = ({item}) => {

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            borderStyle: 'solid',
            borderColor: 'black',
            borderWidth: 1,
            backgroundColor: '#f9c2ff',
            padding: 20,
        },
        title: {
            fontWeight: 'bold',
        },
    });

    return (
        <View style={[styles.container]}>
            <Text style={styles.title}>name: {item.fullName}</Text>
            <Text>description: {item.description}</Text>
            <Text>language: {item.language}</Text>
            <Text>forksCount: {item.forksCount}</Text>
            <Text>ratingAverage: {item.ratingAverage}</Text>
            <Text>review count: {item.reviewCount}</Text>
        </View>
    )
}
