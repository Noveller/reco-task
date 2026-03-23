import type { FC } from "react";
import { NameInput } from "../components/name-input.tsx";
import { CategoryInput } from "../components/category-input.tsx";
import { Section } from "../components/section.tsx";

export const SidebarRight: FC = () => {
    return (
        <div className="sidebar_right">
            <Section title="Filters">
                <div className="filters">
                    <NameInput />
                    <CategoryInput />
                </div>
            </Section>
        </div>
    )
}