import {createContext} from "react";

type SearchContextType = {
    name: string,
    setName: (value: string) => void,
    category: string,
    setCategory: (value: string) => void,
    page: number,
    setPage: (value: number) => void,
    pageSize: number,
    setPageSize: (value: number) => void,
}

export const SearchContext = createContext<SearchContextType | null>(null);