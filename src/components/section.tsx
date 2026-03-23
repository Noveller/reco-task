import type {FC, PropsWithChildren} from "react";

type SectionProps = {
    title: string;
}

export const Section: FC<PropsWithChildren<SectionProps>> = ({  children, title }) => {
    return (
        <div className="section">
            <div className="section-title">
                <span>{ title }</span>
            </div>

            <div className="section-content">
                { children }
            </div>
        </div>
    )
}