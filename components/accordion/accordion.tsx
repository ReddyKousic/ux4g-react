import * as React from "react";


interface AccordionProps {
  id?: string;
  children: React.ReactElement | React.ReactElement[];
  className?: string;
  type?: "single" | "multiple"; 
}

export function Accordion({
  id,
  children,
  className = "",
  type = "single",
}: AccordionProps) {
  const accordionId =
    id || "ux4g-acc-" + Math.random().toString(36).substring(2, 9);

  const enhancedChildren = React.Children.map(children, (child) =>
    React.isValidElement(child)
      ? React.cloneElement(child as React.ReactElement<any>, {
          parentId: accordionId,
          type,
        })
      : child
  );

  return (
    <div className={`accordion ${className}`} id={accordionId}>
      {enhancedChildren}
    </div>
  );
}
