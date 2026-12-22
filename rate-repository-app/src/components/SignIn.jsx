import {View, StyleSheet} from "react-native";
import Text from './Text'

const SignIn = () => {

    const styles = StyleSheet.create({
            container: {
                display: "flex",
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