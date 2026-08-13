import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CaseStudySectionProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  id?: string;
  eyebrow?: string;
  description?: string;
  variant?: "inline" | "panel";
}

export function CaseStudySection({
  title,
  icon,
  children,
  id,
  eyebrow,
  description,
  variant = "inline",
}: CaseStudySectionProps) {
  if (variant === "panel") {
    return (
      <section
        id={id}
        className="scroll-mt-24 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8"
      >
        <div className="mb-6 flex items-start gap-4">
          {icon ? (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              {icon}
            </div>
          ) : null}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {eyebrow ? (
                <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
                  {eyebrow}
                </span>
              ) : null}
              {eyebrow ? <span className="h-px w-5 bg-border" /> : null}
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                {title}
              </h2>
            </div>
            {description ? (
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {children}
      </section>
    );
  }

  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        {icon ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
            {icon}
          </span>
        ) : null}
        <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
          {title}
        </h4>
      </div>
      {children}
    </section>
  );
}
