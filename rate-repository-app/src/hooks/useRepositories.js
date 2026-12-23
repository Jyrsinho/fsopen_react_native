import {useEffect, useState} from "react";

const useRepositories = () => {

    const [repositories, setRepositories] = useState();
    const [loading, setLoading] = useState(true);

    const fetchRepositories = async () => {
        setLoading(true);
        const response = await fetch('http://192.168.10.46:5001/api/repositories');
        const json = await response.json();

        console.log(json)
        setRepositories(json);
        setLoading(false);
    }
    useEffect(() => {
        void fetchRepositories();
    },[])

    return {
        repositories,
        refetchRepositories: fetchRepositories,
        loading,
    }
}
export default useRepositories;