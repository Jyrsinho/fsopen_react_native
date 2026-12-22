import {View, StyleSheet, TextInput, Pressable, Button} from "react-native";
import theme from "../theme";
import {useFormik} from "formik";
import Text from "../components/Text";

const SignIn = () => {

    const styles = StyleSheet.create({
            container: {
                display: "flex",
                flex: 1,
                width: "100%",
                backgroundColor: theme.colors.secondary,
            },
            input: {
                backgroundColor: 'white',
                margin: 5,
                width: '50%',
            },
        }
    )

    const initialValues = {
        username: "",
        password: "",
    }

    const formik = useFormik({
        initialValues,
        onSubmit: (values) => console.log(values)
    })

    return (
        <View style={[styles.container]}>
            <TextInput
                style={styles.input}
                placeholder={'username'}
                value={formik.values.username}
                onChangeText={formik.handleChange('username')}
            />
            <TextInput
                style={styles.input}
                secureTextEntry={true}
                placeholder={'password'}
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
            />
            <Button
                title="Sign In"
                color={theme.colors.button}
                onPress={() => formik.handleSubmit()}
            />
        </View>
    )
}

export default SignIn;