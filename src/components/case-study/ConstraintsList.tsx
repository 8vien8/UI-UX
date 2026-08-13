interface ConstraintsListProps {
  items: string[];
  variant?: "grid" | "numbered";
}

export function ConstraintsList({
  items,
  variant = "grid",
}: ConstraintsListProps) {
  if (variant === "numbered") {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <div
            key={item}
            className="flex gap-4 rounded-2xl border border-border bg-muted/30 p-5"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[11px] font-semibold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="text-sm leading-6 text-muted-foreground">{item}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex gap-3 rounded-xl border border-border bg-muted/30 p-4"
        >
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            {item}
          </p>
        </div>
      ))}
    </div>
  );
}
