import * as React from "react";


export interface AlertProps {
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";
  dismissible?: boolean;
  children: React.ReactNode;
  className?: string;
  role?: string;
}

export const Alert: React.FC<AlertProps> = ({
  variant = "primary",
  dismissible = false,
  children,
  className = "",
  role = "alert",
}) => {
  const base = `alert alert-${variant}`;
  const dismissClass = dismissible ? " alert-dismissible fade show" : "";
  return (
    <div className={`${base}${dismissClass} ${className}`} role={role}>
      {children}
      {dismissible && (
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="alert"
          aria-label="Close"
        />
      )}
    </div>
  );
};
