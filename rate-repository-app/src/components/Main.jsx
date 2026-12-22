import Constants from 'expo-constants'
import {Text, StyleSheet, View} from "react-native";
import RepositoryList from "./RepositoryList";
import theme from "../theme";
import AppBar from "./AppBar";
import { Route, Routes, Navigate } from 'react-router-native';
import SignIn from "./SignIn";
import {StatusBar} from "expo-status-bar";

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
        backgroundColor: theme.colors.primary,

    },
    header: {
        fontSize: theme.fontSizes.heading,
        margin: 10
    }
});

const Main = () => {
    return (
        <View style={styles.container}>
            <StatusBar style={"light"}/>
            <AppBar/>
            <Routes>
                <Route path={'/'} element={< RepositoryList/>}/>
                <Route path={'/sign-in'} element={<SignIn/>}/>
                <Route path={'*'} element={<Navigate to="/" replace />}/>
            </Routes>
        </View>
    )
}

export default Main;