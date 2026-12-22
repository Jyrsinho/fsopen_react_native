import {View, StyleSheet} from "react-native";
import Text from './Text'
import theme from "../theme";

const SignIn = () => {

    const styles = StyleSheet.create({
            container: {
                display: "flex",
                backgroundColor: theme.colors.primary,
            }
        }
    )

    return (
        <View style={[styles.container]}>
            <Text>Let's sign in here</Text>
        </View>
    )
}

export default SignIn;