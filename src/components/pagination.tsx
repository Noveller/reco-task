import {useSearch} from "../providers/search/useSearch.ts";


export const Pagination = () => {

    const {page, setPage, setPageSize} = useSearch()

    return (
        <div className="pagination">
            <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
            <button onClick={() => setPage(page + 1)}>Next</button>

            <select onSelect={(e) => setPageSize(Number(e.currentTarget.value))}>
                <option value="25">25</option>
                <option value="50">50</option>
            </select>
        </div>
    )
}