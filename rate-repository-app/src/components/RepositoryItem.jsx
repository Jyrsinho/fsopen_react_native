import {StyleSheet, View} from "react-native";
import Text from "./Text";
import theme from "../theme";
import {RepositoryBasicInfo} from "./RepositoryBasicInfo";
import {LanguageBar} from "./LanguageBar";
import {RepositoryItemAdditionalInfo} from "./RepositoryItemAdditionalInfo";

export const RepositoryItem = ({item}) => {

    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            backgroundColor: theme.colors.tertiary,
            margin: 5,
        },
    })


    return (
        <View style={[styles.container]}>
            <RepositoryBasicInfo description={item.description}
                                 fullName={item.fullName}
                                 ownerAvatarUrl={item.ownerAvatarUrl}
                                 image={item.image}/>
            <LanguageBar language={item.language}/>
            <RepositoryItemAdditionalInfo starGazersCount={item.stargazersCount} forksCount={item.forksCount} reviewCount={item.reviewCount} ratingAverage={item.ratingAverage}/>
        </View>
    )
}
