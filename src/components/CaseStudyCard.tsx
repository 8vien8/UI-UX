"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { CaseStudy } from "@/data/caseStudies";
import { cn } from "@/lib/utils";
import { CaseStudyEyebrow } from "@/components/case-study/CaseStudyEyebrow";
import { CaseStudySections } from "@/components/case-study/CaseStudySections";
import { ResultsHighlight } from "@/components/case-study/ResultsHighlight";
import { TechStackBadges } from "@/components/case-study/TechStackBadges";

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="relative overflow-hidden border-b border-border gradient-section p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0">
              <CaseStudyEyebrow
                index={index}
                roleLabel={study.role.split(" — ")[0]}
              />
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                {study.title}
              </h3>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {study.tagline}
              </p>
            </div>

            <Link
              href={`/work/${study.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3.5 py-2 text-sm font-medium text-foreground transition-all hover:border-accent hover:text-accent"
            >
              Full case study
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <TechStackBadges items={study.techStack} className="mt-6 flex flex-wrap gap-2" />

          <p className="mt-4 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Role:</span>{" "}
            {study.role}
          </p>
        </div>
      </div>

      <ResultsHighlight results={study.results} className="border-b border-border" />

      <div className="p-6 sm:p-8">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className={cn(
            "flex w-full items-center justify-between rounded-xl border border-border px-4 py-3 text-left text-sm font-medium transition-all",
            "hover:border-accent/40 hover:bg-accent/5",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          )}
        >
          <span>
            {expanded
              ? "Hide case study details"
              : "Explore design decisions & implementation"}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-300",
              expanded && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-8">
                <CaseStudySections study={study} mode="card" />

                <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-accent/25 bg-accent/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div>
                    <p className="font-medium text-foreground">
                      Want the implementation details?
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Explore the complete case study, interaction details, and
                      design-to-code decisions.
                    </p>
                  </div>
                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    View full case study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
