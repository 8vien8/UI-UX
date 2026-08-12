"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";
import { DeviceSkeleton, type DeviceType } from "@/components/ui/Skeleton";

const DEVICES: {
  id: DeviceType;
  label: string;
  hint: string;
  icon: typeof Smartphone;
}[] = [
  {
    id: "mobile",
    label: "Mobile",
    hint: "390px · single column",
    icon: Smartphone,
  },
  {
    id: "tablet",
    label: "Tablet",
    hint: "768px · split layout",
    icon: Tablet,
  },
  {
    id: "desktop",
    label: "Desktop",
    hint: "1280px · three panes",
    icon: Monitor,
  },
];

export function DeviceSkeletonShowcase() {
  const [selected, setSelected] = useState<DeviceType>("desktop");
  const [hovered, setHovered] = useState<DeviceType | null>(null);

  const focused = hovered ?? selected;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-xl text-sm text-muted-foreground">
          Shared shimmer token across breakpoints. Hover or select a device to
          zoom it into focus — the others stay visible for comparison.
        </p>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Device preview"
        >
          {DEVICES.map((device) => {
            const Icon = device.icon;
            const isActive = selected === device.id;

            return (
              <button
                key={device.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelected(device.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-all duration-200 font-medium",
                  isActive
                    ? "border-accent bg-accent-muted/40 text-accent"
                    : "border-border bg-background text-muted-foreground hover:border-accent/40 hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {device.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-side comparison — tablet+ only to avoid mobile overflow */}
      <div className="hidden overflow-hidden rounded-2xl border border-border bg-muted/20 p-4 lg:block md:p-6">
        <div
          className="grid min-w-0 items-end gap-3 lg:gap-5"
          style={{ gridTemplateColumns: "1fr 1.6fr 2.4fr" }}
        >
          {DEVICES.map((device) => {
            const isFocused = focused === device.id;
            const isSelected = selected === device.id;

            return (
              <button
                key={device.id}
                type="button"
                onClick={() => setSelected(device.id)}
                onMouseEnter={() => setHovered(device.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(device.id)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "group relative flex min-w-0 flex-col items-center rounded-2xl border p-3 text-left transition-all duration-300 sm:p-4",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isFocused
                    ? "z-10 border-accent/50 bg-surface shadow-lg shadow-accent/10 ring-1 ring-accent/20"
                    : "border-border/60 bg-background/40 opacity-65 hover:opacity-90",
                )}
                aria-pressed={isSelected}
                aria-label={`Focus ${device.label} skeleton`}
              >
                <div className="mb-3 flex w-full min-w-0 items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p
                      className={cn(
                        "text-xs font-semibold uppercase tracking-wide",
                        isFocused ? "text-accent" : "text-muted-foreground",
                      )}
                    >
                      {device.label}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {device.hint}
                    </p>
                  </div>
                  {isSelected ? (
                    <span className="shrink-0 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">
                      Selected
                    </span>
                  ) : null}
                </div>

                <motion.div
                  animate={{
                    scale: isFocused ? 1 : 0.98,
                    y: isFocused ? -4 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="w-full min-w-0 origin-bottom"
                >
                  <DeviceSkeleton device={device.id} compact />
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Focus Preview */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Focused preview — {DEVICES.find((d) => d.id === selected)?.label}
          </p>
          <p className="text-xs text-muted-foreground">
            {DEVICES.find((d) => d.id === selected)?.hint}
          </p>
        </div>

        <div className="flex h-full items-center justify-center overflow-y-auto py-2">
          <motion.div
            key={selected}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "mx-auto w-full min-w-0",
              selected === "mobile" && "max-w-[240px]",
              selected === "tablet" && "max-w-[420px]",
              selected === "desktop" && "max-w-full",
            )}
          >
            <DeviceSkeleton device={selected} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
