import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResultsHighlightProps {
  results: string[];
  limit?: number;
  className?: string;
}

export function ResultsHighlight({
  results,
  limit = 3,
  className,
}: ResultsHighlightProps) {
  const items = results.slice(0, limit);

  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-2xl border border-border sm:grid-cols-3",
        className
      )}
    >
      {items.map((result, index) => (
        <div
          key={result}
          className={cn(
            "flex gap-3 bg-surface p-5 sm:p-6",
            index > 0 && "border-t border-border sm:border-l sm:border-t-0"
          )}
        >
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {result}
          </p>
        </div>
      ))}
    </div>
  );
}
