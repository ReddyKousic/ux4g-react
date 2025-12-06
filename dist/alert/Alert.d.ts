import * as React from "react";
export interface AlertProps {
    variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";
    dismissible?: boolean;
    children: React.ReactNode;
    className?: string;
    role?: string;
}
export declare const Alert: React.FC<AlertProps>;
