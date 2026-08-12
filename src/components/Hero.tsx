"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { scrollToSection } from "@/lib/utils";

type DemoState = "default" | "hover" | "loading" | "success";

const STATE_LABELS: Record<DemoState, string> = {
  default: "Default",
  hover: "Hover",
  loading: "Loading",
  success: "Success",
};

const STATE_DURATIONS: Record<DemoState, number> = {
  default: 2200,
  hover: 1800,
  loading: 2400,
  success: 2200,
};

const STATE_ORDER: DemoState[] = ["default", "hover", "loading", "success"];

export function Hero() {
  const [demoState, setDemoState] = useState<DemoState>("default");

  useEffect(() => {
    const duration = STATE_DURATIONS[demoState];
    const timer = window.setTimeout(() => {
      setDemoState((current) => {
        const index = STATE_ORDER.indexOf(current);
        return STATE_ORDER[(index + 1) % STATE_ORDER.length];
      });
    }, duration);

    return () => window.clearTimeout(timer);
  }, [demoState]);

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="section-container grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="mb-6 inline-flex items-center rounded-full border border-accent/30 bg-accent-muted/30 px-3 py-1 text-xs font-medium text-accent">
            Open to full-time works
          </span>

          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            UI/UX Engineer — Design and build interfaces
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I care about component states, <strong>design tokens</strong>, and{" "}
            <strong>micro-interactions</strong> that make interfaces feel
            intentional — not accidental.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("work")}
            >
              View Case Studies
            </Button>
            <Button
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="cursor-pointer"
            >
              Booking now
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">State demo</p>
              <p className="text-xs text-muted-foreground">
                Auto-cycling component states
              </p>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
              {STATE_LABELS[demoState]}
            </span>
          </div>

          <motion.div
            animate={{
              scale: demoState === "hover" ? 1.02 : 1,
              y: demoState === "hover" ? -2 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border bg-surface-elevated p-5"
          >
            <div className="mb-4 h-2 w-16 rounded-full bg-accent/70" />
            <p className="text-sm text-muted-foreground">
              Every interface needs explicit states — not just the happy path.
            </p>

            <div className="mt-5">
              <Button
                className="w-full"
                loading={demoState === "loading"}
                success={demoState === "success"}
                variant={demoState === "hover" ? "primary" : "secondary"}
              >
                {demoState === "default" && "Submit feedback"}
                {demoState === "hover" && "Submit feedback"}
                {demoState === "loading" && "Submitting"}
                {demoState === "success" && "Submitted"}
              </Button>
            </div>
          </motion.div>

          <div className="mt-4 flex gap-2">
            {STATE_ORDER.map((state) => (
              <div
                key={state}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  demoState === state ? "bg-accent" : "bg-border"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="section-container mt-16 md:mt-24 lg:mt-32 flex justify-center"
      >
        <button
          type="button"
          onClick={() => scrollToSection("work")}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          aria-label="Scroll to work section"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
          Selected work below
        </button>
      </motion.div>
    </section>
  );
}
