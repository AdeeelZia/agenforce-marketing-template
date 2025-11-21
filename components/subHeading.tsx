import React from "react";
import { cn } from "../lib/ulits";

export const SubHeading = ({
  children,
  className,
  as = "p",
}: {
  children: React.ReactNode;
  className?: String;
  as?: "h1" | "h2" | "p";
}) => {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "text-base md:text-lg text-neutral-400 dark:text-neutral-600 font-inter max-w-xl",
        className
      )}
    >
      {children}
    </Tag>
  );
};
