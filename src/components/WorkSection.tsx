"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { CASE_STUDIES } from "@/data/caseStudies";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { cn } from "@/lib/utils";

const INITIAL_VISIBLE = 2;

export function WorkSection() {
  const [showAll, setShowAll] = useState(false);

  const visibleStudies = showAll
    ? CASE_STUDIES
    : CASE_STUDIES.slice(0, INITIAL_VISIBLE);

  const hasMore = CASE_STUDIES.length > INITIAL_VISIBLE;

  return (
    <section id="work" className="section-padding scroll-mt-16">
      <div className="section-container">
        <p className="section-label">Selected Work</p>

        <h2 className="section-title">From Design to Production</h2>

        <p className="section-description">
          Design systems, responsive React interfaces, and production-ready UI —
          built from real product constraints, not just polished mockups.
        </p>

        <div className="mt-12 space-y-8">
          {visibleStudies.map((study, index) => (
            <CaseStudyCard key={study.slug} study={study} index={index} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              className={cn(
                "group inline-flex items-center gap-2 rounded-xl",
                "border border-border bg-surface px-5 py-2.5",
                "text-sm font-medium text-foreground",
                "transition-all duration-200",
                "hover:border-accent/40 hover:bg-accent-muted/20",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                "focus-visible:outline-accent",
              )}
            >
              {showAll ? "Collapse" : "Show all work"}

              {showAll ? (
                <ChevronUp className="h-4 w-4 transition-transform duration-200" />
              ) : (
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
