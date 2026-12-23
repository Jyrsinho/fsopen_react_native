import { Pressable, StyleSheet} from 'react-native';
import Text from './Text'
import theme from "../theme";

const MyButton = ({title, onPress}) => {

    const styles = StyleSheet.create({
        container: {
            backgroundColor: theme.colors.button,
            padding: 10
        }
    })

    return (
        <Pressable style={styles.container} onPress={onPress}>
            <Text color={'textLight'}>{title}</Text>
        </Pressable>
    )
}

export default MyButton;