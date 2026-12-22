import {ScrollView, StyleSheet, View} from 'react-native';
import Constants from 'expo-constants';
import theme from "../theme";
import {AppBarTab} from "./AppBarTab";
import {Link} from "react-router-native";

const styles = StyleSheet.create({
    container: {
        paddingTop: Constants.statusBarHeight,
        backgroundColor: theme.colors.tab,
        width: '100%',
    },
    scrollView: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
    },
    contentContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        flexGrow: 1
    },
    link: {
        margin: 15
    }
});

const AppBar = () => {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} horizontal={true} contentContainerStyle={styles.contentContainer}>
                <Link style={styles.link} to={'/repositories'}>
                    <AppBarTab text={'repositories'}/>
                </Link>
                <Link style={styles.link} to={'/sign-in'}>
                    <AppBarTab text={'sign in'}/>
                </Link>
                <Link style={styles.link} to={'/sign-up'}>
                    <AppBarTab text={'sign up'}/>
                </Link>
                <Link  style={styles.link} to={'/login'}>
                    <AppBarTab text={'login'}/>
                </Link>
                <Link style={styles.link} to={'/register'}>
                    <AppBarTab text={'login2'}/>
                </Link>
                <Link to={'/hello'}>
                    <AppBarTab text={'hello'}/>
                </Link>
            </ScrollView>
        </View>
    );
};

export default AppBar;