import React from "react";
import { cn } from "../lib/ulits";

export const Container = ({
  className,
  children,
}: {
  className?: String;
  children: React.ReactNode;
}) => {
  return <div className={cn("max-w-7xl mx-auto", className)}>{children}</div>;
};
