import {Image, StyleSheet, View} from "react-native";
import Text from "./Text";

export function RepositoryBasicInfo({fullName, description, ownerAvatarUrl}) {

    const styles = StyleSheet.create({
        container: {
            display: 'flex',
            flexDirection: 'row',
        },
        subContainer: {
            display: 'flex',
            flexDirection: 'column',
            flex: 1
        },
        avatar: {
            width: 66,
            height: 58,
            margin: 10
        },
        text: {
            margin: 5,
            width: '100%',
        }
    });

    return (
        <View style={styles.container}>
            <Image style={styles.avatar} src={ownerAvatarUrl}/>
            <View style={styles.subContainer}>
                <Text style={styles.text} fontWeight={'bold'} fontSize={'subheading'}>name: {fullName} </Text>
                <Text style={styles.text}>description: {description}</Text>
            </View>
        </View>
    )
}