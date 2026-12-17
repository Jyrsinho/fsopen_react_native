import Constants from 'expo-constants'
import { Text, StyleSheet, View } from "react-native";
import RepositoryList from "./RepositoryList";
import theme from "../theme";
import AppBar from "./AppBar";

const styles = StyleSheet.create({
    container: {
        marginTop: Constants.statusBarHeight,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.primary,

    },
    header: {
        fontSize: theme.fontSizes.heading,

    }
});

const Main = () => {
    return (
        <View style={styles.container}>
            <AppBar/>
            <Text style={styles.header}>Rate Repository Application</Text>
            <RepositoryList/>
        </View>
    )
}

export default Main;