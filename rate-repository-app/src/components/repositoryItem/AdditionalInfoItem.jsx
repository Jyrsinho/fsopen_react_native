import {StyleSheet, View} from "react-native";
import Text from "../Text";

export function AdditionalInfoItem({label, value}) {
    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            flexDirection: 'column'
        }
    })

    const formatValue = (value) => {
        if (value < 1000) return value;

        return `${(value / 1000).toFixed(1)}k`
    }

    const parsedValue = formatValue(value)

    return (
        <View style={styles.container}>
            <Text fontWeight={'bold'} fontSize={'subheading'}>{label}</Text>
            <Text>{parsedValue}</Text>
        </View>
    )
}