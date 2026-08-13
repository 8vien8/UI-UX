import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

interface ProjectNavigationProps {
  label: string;
  study: CaseStudy;
  direction: "previous" | "next";
}

export function ProjectNavigation({
  label,
  study,
  direction,
}: ProjectNavigationProps) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`${label}: ${study.title}`}
      className={cn(
        "group block min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-5",
        "transition-all duration-200 hover:border-accent/40 hover:bg-accent/5",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isNext && "sm:text-right"
      )}
    >
      <p
        className={cn(
          "text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
          isNext && "sm:text-right"
        )}
      >
        {label}
      </p>
      <div
        className={cn(
          "mt-3 flex min-w-0 items-center gap-3",
          isNext && "sm:justify-end"
        )}
      >
        {!isNext ? (
          <ArrowLeft
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-x-1 group-hover:text-accent"
          />
        ) : null}
        <div className={cn("min-w-0 flex-1", isNext && "sm:flex-none sm:max-w-[85%]")}>
          <p className="font-medium leading-snug break-words text-foreground">
            {study.title}
          </p>
          <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-muted-foreground">
            {study.tagline}
          </p>
        </div>
        {isNext ? (
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-accent"
          />
        ) : null}
      </div>
    </Link>
  );
}
