interface ProcessListProps {
  steps: string[];
  variant?: "grid" | "timeline";
}

export function ProcessList({ steps, variant = "grid" }: ProcessListProps) {
  if (variant === "timeline") {
    return (
      <div className="relative">
        <div className="absolute bottom-5 left-3.5 top-5 hidden w-px bg-border sm:block" />
        <ol className="space-y-4">
          {steps.map((step, index) => (
            <li key={step} className="relative flex gap-4">
              <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-surface text-[11px] font-semibold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="rounded-2xl border border-border bg-muted/30 p-5">
                <p className="text-sm leading-6 text-muted-foreground">{step}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {steps.map((step, index) => (
        <li
          key={step}
          className="flex gap-4 rounded-xl border border-border bg-muted/30 p-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="text-sm leading-relaxed text-muted-foreground">{step}</p>
        </li>
      ))}
    </ol>
  );
}
