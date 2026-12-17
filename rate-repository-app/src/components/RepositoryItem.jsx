import {StyleSheet, View} from "react-native";
import Text from "./Text";
import theme from "../theme";
import {RepositoryBasicInfo} from "./RepositoryBasicInfo";

export const RepositoryItem = ({item}) => {

    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            backgroundColor: theme.colors.secondary,
            borderColor: 'black',
            borderWidth: 1,
        },
    })


    return (
        <View style={[styles.container]}>
            <RepositoryBasicInfo description={item.description}
                                 fullName={item.fullName}
                                 ownerAvatarUrl={item.ownerAvatarUrl}
                                 image={item.image}/>
            <Text>language: {item.language}</Text>
            <Text>forksCount: {item.forksCount}</Text>
            <Text>ratingAverage: {item.ratingAverage}</Text>
            <Text>review count: {item.reviewCount}</Text>
        </View>
    )
}
