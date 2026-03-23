import {type FC, useRef} from "react";

import debounce from 'lodash/debounce'
import {useSearch} from "../providers/search/useSearch.ts";

export const NameInput: FC = () => {
    const { setName } = useSearch()

    const debounceSet = useRef(debounce((value: string) => setName(value), 300))

    return (
        <input name="name" placeholder="Name filter" onChange={(e) => debounceSet.current(e.target.value)} />
    );
}