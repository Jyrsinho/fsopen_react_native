import {FlatList, StyleSheet, View} from 'react-native';
import {RepositoryItem} from "./RepositoryItem";
import repositories from '../data/repositories.js';

const styles = StyleSheet.create({
    separator: {
        height: 5,
    },
});

const ItemSeparator = () => <View style={styles.separator}/>;

const RepositoryList = () => {
    return (
        <FlatList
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