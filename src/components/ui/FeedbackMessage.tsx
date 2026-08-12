import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type FeedbackVariant = "error" | "warning" | "success" | "info";

interface FeedbackMessageProps {
  variant: FeedbackVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<
  FeedbackVariant,
  { box: string; title: string; body: string }
> = {
  error: {
    box: "border-error/30 bg-error-muted text-error",
    title: "text-error",
    body: "text-error/90",
  },
  warning: {
    box: "border-warning/30 bg-warning-muted text-warning",
    title: "text-warning",
    body: "text-warning/90",
  },
  success: {
    box: "border-success/30 bg-success-muted text-success",
    title: "text-success",
    body: "text-success/90",
  },
  info: {
    box: "border-info/30 bg-info-muted text-info",
    title: "text-info",
    body: "text-info/90",
  },
};

export function FeedbackMessage({
  variant,
  title,
  children,
  className,
}: FeedbackMessageProps) {
  const styles = variantStyles[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl border px-4 py-3 text-sm",
        styles.box,
        className
      )}
    >
      {title ? (
        <p className={cn("mb-1 font-medium", styles.title)}>{title}</p>
      ) : null}
      <div className={styles.body}>{children}</div>
    </div>
  );
}
