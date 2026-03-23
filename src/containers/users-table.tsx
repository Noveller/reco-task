import {useApps} from "../hooks/useApps.ts";
import {Pagination} from "../components/pagination.tsx";

export const UsersTable = () => {
    const { apps } = useApps();

    return (
        <div className="container">
                <table>
                    <thead>
                    <tr>
                        <th><div>Name</div></th>
                        <th><div>Category</div></th>
                        <th><div>Connection</div></th>
                    </tr>
                    </thead>
                    <tbody>

                    {apps.map((app) => (
                        <tr key={app.appName}>
                            <td><div>{app.appName}</div></td>
                            <td><div>{app.category}</div></td>
                            <td><div>{app.appSources.join(', ')}</div></td>
                        </tr>
                    ))}
                    </tbody>
                </table>

              <Pagination></Pagination>
            </div>
    )
}