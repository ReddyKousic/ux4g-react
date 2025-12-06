import { type ReactNode } from "react";

interface AccordionItemProps {
  parentId?: string;
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  type?: "single" | "multiple"; // NEW
}

export function AccordionItem({
  parentId,
  title,
  children,
  defaultOpen = false,
  type = "single",
}: AccordionItemProps) {
  const id = "ux4g-accitem-" + Math.random().toString(36).substring(2, 9);

  const parentAttribute =
    type === "single" ? { "data-bs-parent": `#${parentId}` } : {};

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading-${id}`}>
        <button
          className={`accordion-button ${defaultOpen ? "" : "collapsed"}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${id}`}
          aria-expanded={defaultOpen}
          aria-controls={`collapse-${id}`}
        >
          {title}
        </button>
      </h2>

      <div
        id={`collapse-${id}`}
        className={`accordion-collapse collapse ${
          defaultOpen ? "show" : ""
        }`}
        aria-labelledby={`heading-${id}`}
        {...parentAttribute}
      >
        <div className="accordion-body">{children}</div>
      </div>
    </div>
  );
}
