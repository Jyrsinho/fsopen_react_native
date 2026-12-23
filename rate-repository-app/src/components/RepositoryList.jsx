import {FlatList,  StyleSheet, View} from 'react-native';
import {RepositoryItem} from "./RepositoryItem";
import {useEffect, useState} from "react";
import useRepositories from "../hooks/useRepositories";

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
    const {repositories} = useRepositories();

    const repositoryNodes = repositories
        ? repositories.edges.map(edge => edge.node)
        : [];

    return (
        <FlatList
            style={styles.list}
            data={repositoryNodes}
            ItemSeparatorComponent={ItemSeparator}
            renderItem={({item}) => {
                return (
                    <RepositoryItem item={item}/>
                )
            }}
        />
    );
};

export default RepositoryList;