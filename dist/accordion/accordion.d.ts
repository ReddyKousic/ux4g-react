import * as React from "react";
interface AccordionProps {
    id?: string;
    children: React.ReactElement | React.ReactElement[];
    className?: string;
    type?: "single" | "multiple";
}
export declare function Accordion({ id, children, className, type, }: AccordionProps): import("react/jsx-runtime").JSX.Element;
export {};
