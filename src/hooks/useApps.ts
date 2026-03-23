import {useSearch} from "../providers/search/useSearch.ts";
import {useEffect, useState} from "react";
import apiService, {type App} from '../api/api-service.ts';

export const useApps = () => {
    const {name, category, page} = useSearch();
    const [loading, setLoading] = useState(false);
    const [apps, setApps] = useState<App[]>([]);
    const [errors, setErrors] = useState<string | null>(null);

    useEffect(() => {
        apiService.fetchApps({
            appName: name,
            category,
            pageNumber: page,
            pageSize: 25,
        }).then((data) => {
            return setApps(data.data.appRows)
        }).catch((e) => setErrors(e.message)).finally(() => {
            setLoading(false);
        });
    }, [category, name, page])

    return { apps, loading, errors };
}