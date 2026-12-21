import {StyleSheet, View} from "react-native";
import Text from "./Text";

export function AdditionalInfoItem({label, value}) {
    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            flexDirection: 'column'
        }
    })

    return (
        <View style={styles.container}>
            <Text fontWeight={'bold'} fontSize={'subheading'}>{label}</Text>
            <Text>{value}</Text>
        </View>
    )
}