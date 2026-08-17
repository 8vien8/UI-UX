"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import type { ProjectTimeline } from "@/data/caseStudies";

interface ProjectTimelineSectionProps {
  timeline: ProjectTimeline;
}

export function ProjectTimelineSection({
  timeline,
}: ProjectTimelineSectionProps) {
  return (
    <div className="space-y-5">
      {/* Duration badge */}
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-muted/30 px-3 py-1.5 text-xs font-semibold text-accent">
          <Clock className="h-3.5 w-3.5" />
          {timeline.duration}
        </span>
        <span className="text-xs text-muted-foreground">
          {timeline.phases.length} phases
        </span>
      </div>

      {/* Desktop: Horizontal timeline */}
      <div className="hidden md:block">
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-5 h-px bg-gradient-to-r from-accent/60 via-accent-secondary/40 to-accent/60" />

          <div className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${timeline.phases.length}, 1fr)` }}>
            {timeline.phases.map((phase, index) => (
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="flex flex-col items-center text-center"
              >
                {/* Node */}
                <div className="relative z-10 mb-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent/50 bg-surface text-xs font-bold text-accent shadow-sm shadow-accent/10">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Phase label */}
                <p className="max-w-[140px] text-xs leading-5 text-muted-foreground">
                  {phase}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: Vertical timeline */}
      <div className="md:hidden">
        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-accent/60 via-accent-secondary/40 to-accent/60" />

          <div className="space-y-4">
            {timeline.phases.map((phase, index) => (
              <motion.div
                key={phase}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                className="relative flex items-start gap-3"
              >
                {/* Node */}
                <div className="absolute -left-8 flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent/50 bg-surface text-[10px] font-bold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Phase label */}
                <div className="flex min-h-[32px] items-center rounded-xl border border-border/60 bg-background/60 px-3 py-2">
                  <p className="text-sm leading-5 text-muted-foreground">
                    {phase}
                  </p>
                </div>

                {/* Arrow between phases (not on last) */}
                {index < timeline.phases.length - 1 && (
                  <ArrowRight className="absolute -left-[11px] top-[34px] h-3 w-3 rotate-90 text-accent/40" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
