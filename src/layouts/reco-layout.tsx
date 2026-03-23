import { Outlet } from "react-router";
import {SearchProvider} from "../providers/search/provider.tsx";
import {SidebarLeft} from "../layout/sidebar_left.tsx";
import {Content} from "../layout/content.tsx";
import {SidebarRight} from "../layout/sidebar_right.tsx";

export const RecoLayout = () => {
    return (
        <div className="layout">
            <SearchProvider>
                <SidebarLeft></SidebarLeft>
                <Content>
                    <Outlet />
                </Content>
                <SidebarRight></SidebarRight>
            </SearchProvider>
        </div>
    )
}