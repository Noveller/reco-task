import {type FC, useRef} from "react";
import {useSearch} from "../providers/search/useSearch.ts";
import debounce from "lodash/debounce";

export const CategoryInput: FC = () => {
    const { setCategory } = useSearch()

    const debounceSet = useRef(debounce((value: string) => setCategory(value), 300))

    return (
        <input name="category" placeholder="Category filter" onChange={(e) => debounceSet.current(e.target.value)} />
    );
}