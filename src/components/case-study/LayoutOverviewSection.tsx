"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import type { DeviceLayoutInfo } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

const DEVICE_ICONS = {
  mobile: Smartphone,
  tablet: Tablet,
  desktop: Monitor,
} as const;

const DEVICE_COLORS = {
  mobile: "from-accent/20 to-accent/5",
  tablet: "from-accent-secondary/20 to-accent-secondary/5",
  desktop: "from-accent/15 via-accent-secondary/10 to-transparent",
} as const;

function MiniLayoutDiagram({ device }: { device: DeviceLayoutInfo["device"] }) {
  if (device === "mobile") {
    return (
      <div className="flex flex-col gap-1">
        <div className="h-1.5 w-full rounded-sm skeleton-shimmer" />
        <div className="h-6 w-full rounded-sm skeleton-shimmer" />
        <div className="h-6 w-full rounded-sm skeleton-shimmer" />
        <div className="h-3 w-full rounded-sm skeleton-shimmer" />
      </div>
    );
  }

  if (device === "tablet") {
    return (
      <div className="flex gap-1">
        <div className="flex w-2/5 flex-col gap-1">
          <div className="h-3 w-full rounded-sm skeleton-shimmer" />
          <div className="h-3 w-full rounded-sm skeleton-shimmer" />
          <div className="h-3 w-full rounded-sm skeleton-shimmer" />
        </div>
        <div className="flex w-3/5 flex-col gap-1">
          <div className="h-2 w-full rounded-sm skeleton-shimmer" />
          <div className="h-5 w-full rounded-sm skeleton-shimmer" />
          <div className="h-2 w-full rounded-sm skeleton-shimmer" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-1">
      <div className="flex w-1/4 flex-col gap-1">
        <div className="h-2 w-full rounded-sm skeleton-shimmer" />
        <div className="h-2 w-full rounded-sm skeleton-shimmer" />
        <div className="h-2 w-full rounded-sm skeleton-shimmer" />
      </div>
      <div className="flex w-2/4 flex-col gap-1">
        <div className="h-1.5 w-full rounded-sm skeleton-shimmer" />
        <div className="h-4 w-full rounded-sm skeleton-shimmer" />
        <div className="h-1.5 w-full rounded-sm skeleton-shimmer" />
      </div>
      <div className="flex w-1/4 flex-col gap-1">
        <div className="h-2 w-full rounded-sm skeleton-shimmer" />
        <div className="h-4 w-full rounded-sm skeleton-shimmer" />
      </div>
    </div>
  );
}

interface LayoutOverviewSectionProps {
  layouts: DeviceLayoutInfo[];
}

export function LayoutOverviewSection({ layouts }: LayoutOverviewSectionProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {layouts.map((layout, index) => {
        const Icon = DEVICE_ICONS[layout.device];
        const gradient = DEVICE_COLORS[layout.device];

        return (
          <motion.div
            key={layout.device}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            {/* Gradient overlay */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b opacity-60 transition-opacity duration-300 group-hover:opacity-100",
                gradient
              )}
            />

            {/* Header */}
            <div className="relative mb-4 flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold capitalize text-foreground">
                    {layout.device}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {layout.breakpoint}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-accent-muted/50 px-2 py-0.5 text-[10px] font-medium text-accent">
                {layout.columns}
              </span>
            </div>

            {/* Mini diagram */}
            <div className="relative mb-4 rounded-xl border border-border/60 bg-background/60 p-3">
              <MiniLayoutDiagram device={layout.device} />
            </div>

            {/* Description */}
            <p className="relative mb-4 text-sm leading-relaxed text-muted-foreground">
              {layout.layoutDescription}
            </p>

            {/* Key features */}
            <ul className="relative space-y-2">
              {layout.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}
