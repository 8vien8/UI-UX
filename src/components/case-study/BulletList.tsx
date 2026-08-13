import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BulletListProps {
  items: string[];
  variant?: "compact" | "detailed";
}

export function BulletList({ items, variant = "compact" }: BulletListProps) {
  const isDetailed = variant === "detailed";

  return (
    <ul className={cn(isDetailed ? "space-y-4" : "space-y-3")}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex gap-3 text-sm text-muted-foreground",
            isDetailed ? "leading-6" : "leading-relaxed"
          )}
        >
          {isDetailed ? (
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
          ) : (
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
