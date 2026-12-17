import {StyleSheet, View} from 'react-native';
import Constants from 'expo-constants';
import theme from "../theme";
import {AppBarTab} from "./AppBarTab";

const styles = StyleSheet.create({
    container: {
        paddingTop: Constants.statusBarHeight,
        paddingBottom: 5,
        backgroundColor: theme.colors.tab,
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginBottom: 5
    },
    text:{
        color: theme.colors.textSecondary
    }
});

const handlePress = () => {
    console.log('handling press')
}

const AppBar = () => {
    return (
        <View style={styles.container}>
            <AppBarTab text={'repositories'} onPress={handlePress}/>
        </View>
    );
};

export default AppBar;