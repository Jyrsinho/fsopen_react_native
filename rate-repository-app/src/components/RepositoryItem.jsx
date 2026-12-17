import {View, StyleSheet } from "react-native";
import Text from "./Text";
import theme from "../theme";

export const RepositoryItem = ({item}) => {

    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            backgroundColor: theme.colors.secondary,
            borderColor: 'black',
            borderWidth: 1,
        },
        text: {
            margin: 2
        }
    })


    return (
        <View style={[styles.container]}>
            <Text style={styles.text} fontWeight={'bold'} fontSize={'subheading'} >name: {item.fullName} </Text>
            <Text>description: {item.description}</Text>
            <Text>language: {item.language}</Text>
            <Text>forksCount: {item.forksCount}</Text>
            <Text>ratingAverage: {item.ratingAverage}</Text>
            <Text>review count: {item.reviewCount}</Text>
        </View>
    )
}
