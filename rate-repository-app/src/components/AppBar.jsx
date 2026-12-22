import {StyleSheet, View} from 'react-native';
import Constants from 'expo-constants';
import theme from "../theme";
import {AppBarTab} from "./AppBarTab";
import {Link} from "react-router-native";

const styles = StyleSheet.create({
    container: {
        paddingTop: Constants.statusBarHeight,
        paddingBottom: 5,
        backgroundColor: theme.colors.tab,
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        padding: 10,
        marginBottom: 5
    },
    text: {
        color: theme.colors.textSecondary
    }
});

const AppBar = () => {
    return (
        <View style={styles.container}>
            <Link to={'/repositories'}>
                <AppBarTab text={'repositories'}/>
            </Link>
            <Link to={'/sign-in'}>
                <AppBarTab text={'sign in'}/>
            </Link>
        </View>
    );
};

export default AppBar;