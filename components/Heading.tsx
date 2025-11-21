import React from "react";
import { cn } from "../lib/ulits";

export const Heading = ({
  children,
  className,
  as = "h2",
}: {
  children: React.ReactNode;
  className?: String;
  as?: "h1" | "h2";
}) => {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "text-2xl md:text-4xl lg:text-6xl tracking-tight font-display font-bold" , className
      )}
    >
      {children}
    </Tag>
  );
};
