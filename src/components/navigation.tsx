import {NavLink} from "react-router";

export const Navigation = () => {
    return (
        <nav>
            <NavLink to="/" end>APPS DISCOVERY</NavLink>
            <NavLink to="/inventory">APPS INVENTORY</NavLink>
            <NavLink to="/settings">SETTINGS</NavLink>
        </nav>
    )
}