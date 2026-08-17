"use client";

import { motion } from "framer-motion";
import { Clock, Users, ShieldCheck, Quote } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";

interface ProjectOverviewBarProps {
  study: CaseStudy;
}

const OVERVIEW_ITEMS = [
  {
    key: "audience",
    icon: Users,
    label: "Target Audience",
    getValue: (s: CaseStudy) => s.targetAudience,
  },
  {
    key: "duration",
    icon: Clock,
    label: "Duration",
    getValue: (s: CaseStudy) => s.timeline.duration,
  },
  {
    key: "a11y",
    icon: ShieldCheck,
    label: "Accessibility",
    getValue: (s: CaseStudy) => s.accessibility.standards.join(" · "),
  },
] as const;

export function ProjectOverviewBar({ study }: ProjectOverviewBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="space-y-5"
    >
      {/* Quick facts bar */}
      <div className="grid gap-3 sm:grid-cols-3">
        {OVERVIEW_ITEMS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 + index * 0.08 }}
              className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-0.5 text-sm font-medium leading-snug text-foreground">
                  {item.getValue(study)}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Design philosophy quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent/5 via-surface to-accent-secondary/5 p-5 sm:p-6"
      >
        <Quote className="absolute -right-2 -top-2 h-16 w-16 rotate-12 text-accent/8" />
        <div className="relative">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
            Design Philosophy
          </p>
          <p className="mt-2 text-sm italic leading-relaxed text-muted-foreground sm:text-base">
            &ldquo;{study.designPhilosophy}&rdquo;
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
