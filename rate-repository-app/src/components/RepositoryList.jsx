import {FlatList, SafeAreaView, StyleSheet, View} from 'react-native';
import {RepositoryItem} from "./RepositoryItem";
import repositories from '../data/repositories.js';

const styles = StyleSheet.create({
    separator: {
        height: 10,
    },
    list: {
        display: 'flex',
        flex: 1,
        width: '100%',
    }
});

const ItemSeparator = () => <View style={styles.separator}/>;

const RepositoryList = () => {
    return (
        <FlatList
            style={styles.list}
            data={repositories}
            ItemSeparatorComponent={ItemSeparator}
            renderItem={({item}) => {
                return (
                    <RepositoryItem item={item}/>
                )
            }}
        />

        // other props
    );
};

export default RepositoryList;