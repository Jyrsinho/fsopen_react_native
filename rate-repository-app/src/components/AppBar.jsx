import {View, StyleSheet, Pressable, Text} from 'react-native';
import Constants from 'expo-constants';
import theme from "../theme";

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
            <Pressable onPress={handlePress}>
                <Text>I'm pressable!</Text>
            </Pressable>
        </View>
    );
};

export default AppBar;