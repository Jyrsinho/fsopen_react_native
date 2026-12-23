import {StyleSheet, View} from "react-native";
import {AdditionalInfoItem} from "./AdditionalInfoItem";

export function RepositoryItemAdditionalInfo({reviewCount, forksCount, starGazersCount, ratingAverage}) {

    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-evenly',
        }
    })


    return (
        <View style={styles.container}>
            <AdditionalInfoItem label={'reviews'} value={reviewCount}/>
            <AdditionalInfoItem label={'forks'} value={forksCount}/>
            <AdditionalInfoItem label={'rating'} value={ratingAverage}/>
            <AdditionalInfoItem label={'stars'} value={starGazersCount}/>
        </View>
    )
}