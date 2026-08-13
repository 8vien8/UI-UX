import { cn } from "@/lib/utils";

interface TextPanelProps {
  label: string;
  text: string;
  accent?: boolean;
  className?: string;
}

export function TextPanel({
  label,
  text,
  accent = false,
  className,
}: TextPanelProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5 sm:p-6",
        accent
          ? "border-accent/30 bg-accent/5"
          : "border-border bg-muted/30",
        className
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
    </div>
  );
}
