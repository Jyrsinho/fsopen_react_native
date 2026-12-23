import {View, StyleSheet, TextInput, Pressable, Button} from "react-native";
import theme from "../theme";
import {useFormik} from "formik";
import Text from "../components/Text";
import * as yup from "yup";

const validationSchema = yup.object().shape({
    username: yup.string().required("Username is required"),
    password: yup.string().required("Password is required"),
})

const SignIn = () => {

    const styles = StyleSheet.create({
            container: {
                display: "flex",
                alignItems: "center",
                flex: 1,
                width: "100%",
                backgroundColor: theme.colors.secondary,
            },
            input: {
                backgroundColor: 'white',
                margin: 5,
                width: '50%',
            },
            errorInput: {
                borderColor: theme.colors.error,
                borderWidth: 1,
                borderStyle: 'solid',
            },
            error: {
                color: theme.colors.error,
            }
        }
    )

    const initialValues = {
        username: "",
        password: "",
    }

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: (values ) => {
            console.log('calling onSubmit')
            console.log(values)
        }
    })

    return (
        <View style={[styles.container]}>
            <TextInput
                style={[styles.input,!formik.errors.username ? styles.input : styles.input && styles.errorInput]}
                placeholder={'username'}
                value={formik.values.username}
                onChangeText={formik.handleChange('username')}
                onBlur={formik.handleBlur('username')}
            />
            {formik.touched.username && formik.errors && (
                <Text style={styles.error}>{formik.errors.username}</Text>
            )}
            <TextInput
                style={[styles.input,!formik.errors.password ? styles.input : styles.input && styles.errorInput]}
                secureTextEntry={true}
                placeholder={'password'}
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
                onBlur={formik.handleBlur('password')}
            />
            {formik.touched.password && formik.errors && (
                <Text style={styles.error}>{formik.errors.password}</Text>
            )}
            <Button
                title="Sign In"
                color={theme.colors.button}
                onPress={() => formik.handleSubmit()}
            />
        </View>
    )
}

export default SignIn;