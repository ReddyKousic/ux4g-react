import { type ReactNode } from "react";
interface AccordionItemProps {
    parentId?: string;
    title: string;
    children: ReactNode;
    defaultOpen?: boolean;
    type?: "single" | "multiple";
}
export declare function AccordionItem({ parentId, title, children, defaultOpen, type, }: AccordionItemProps): import("react/jsx-runtime").JSX.Element;
export {};
