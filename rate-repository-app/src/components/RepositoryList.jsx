import {FlatList,  StyleSheet, View} from 'react-native';
import {RepositoryItem} from "./RepositoryItem";
import {useEffect, useState} from "react";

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

    const [repositories, setRepositories] = useState();

    const fetchRepositories = async () => {
        const response = await fetch('http://192.168.10.46:5001/api/repositories');
        const json = await response.json();

        console.log(json)

        setRepositories(json);
    }


    useEffect(() => {
        void fetchRepositories();
    },[])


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

        // other props
    );
};

export default RepositoryList;