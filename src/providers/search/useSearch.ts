import { useContext } from "react";
import { SearchContext } from "./context.tsx";

export const useSearch = () => {
    const ctx = useContext(SearchContext);

    if (!ctx) {
        throw new Error('useSearch must be used in SearchProvider');
    }

    return ctx;
}