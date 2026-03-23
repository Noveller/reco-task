import {type PropsWithChildren, useState} from "react";
import {SearchContext} from "./context.tsx";

export const SearchProvider = ({ children }: PropsWithChildren) => {
    const [name, setName] = useState<string>('');
    const [category, setCategory] = useState<string>('');
    const [page, setPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(25);

    return (
        <SearchContext value={{ name, category, setCategory, setName, page, setPage, pageSize, setPageSize }}>
            {children}
        </SearchContext>
    )
}