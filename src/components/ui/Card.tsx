import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-6 shadow-sm",
        interactive &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}
