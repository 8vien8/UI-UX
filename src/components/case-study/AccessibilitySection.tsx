"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import type { AccessibilityInfo } from "@/data/caseStudies";

interface AccessibilitySectionProps {
  accessibility: AccessibilityInfo;
}

export function AccessibilitySection({
  accessibility,
}: AccessibilitySectionProps) {
  return (
    <div className="space-y-5">
      {/* Standards badges */}
      <div className="flex flex-wrap gap-2">
        {accessibility.standards.map((standard) => (
          <motion.span
            key={standard}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 rounded-xl border border-success/30 bg-success-muted/30 px-3 py-1.5 text-xs font-semibold text-success"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {standard}
          </motion.span>
        ))}
      </div>

      {/* Practices list */}
      <div className="grid gap-3 sm:grid-cols-2">
        {accessibility.keyPractices.map((practice, index) => (
          <motion.div
            key={practice}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.3, delay: index * 0.06 }}
            className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 px-4 py-3"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success/70" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {practice}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
