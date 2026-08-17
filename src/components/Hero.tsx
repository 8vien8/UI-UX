"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, CheckCircle2, CircleAlert } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { scrollToSection } from "@/lib/utils";

type DemoState =
  | "default"
  | "hover"
  | "focus"
  | "loading"
  | "success"
  | "error"
  | "disabled";

const STATE_LABELS: Record<DemoState, string> = {
  default: "Default",
  hover: "Hover",
  focus: "Focus",
  loading: "Loading",
  success: "Success",
  error: "Error",
  disabled: "Disabled",
};

const STATE_DURATIONS: Record<DemoState, number> = {
  default: 1800,
  hover: 1600,
  focus: 1600,
  loading: 2200,
  success: 2000,
  error: 2200,
  disabled: 1800,
};

const STATE_ORDER: DemoState[] = [
  "default",
  "hover",
  "focus",
  "loading",
  "success",
  "error",
  "disabled",
];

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

  const isHover = demoState === "hover";
  const isFocus = demoState === "focus";
  const isLoading = demoState === "loading";
  const isSuccess = demoState === "success";
  const isError = demoState === "error";
  const isDisabled = demoState === "disabled";

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="section-container grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="mb-6 inline-flex items-center rounded-full border border-accent/30 bg-accent-muted/30 px-3 py-1 text-xs font-medium text-accent">
            Open to full-time works
          </span>

          <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            UI/UX Engineer — Design and build interfaces
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I care about <strong>component states</strong>,{" "}
            <strong>design tokens</strong>, and{" "}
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
              Contact now
            </Button>
          </div>
        </motion.div>

        {/* State Demo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="glass-card p-6 sm:p-8"
        >
          {/* Demo Header */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-foreground">State demo</p>

              <p className="text-xs text-muted-foreground">
                Auto-cycling component states
              </p>
            </div>

            <motion.span
              key={demoState}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                isError
                  ? "bg-destructive/10 text-destructive"
                  : isSuccess
                    ? "bg-accent/10 text-accent"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {STATE_LABELS[demoState]}
            </motion.span>
          </div>

          {/* Component Preview */}
          <motion.div
            animate={{
              scale: isHover ? 1.02 : 1,
              y: isHover ? -2 : 0,
            }}
            transition={{ duration: 0.3 }}
            className={`rounded-2xl border bg-surface-elevated p-5 transition-colors ${
              isFocus
                ? "border-accent ring-2 ring-accent/20"
                : isError
                  ? "border-destructive/50"
                  : isSuccess
                    ? "border-accent/40"
                    : "border-border"
            }`}
          >
            {/* Fake content */}
            <div className="mb-5">
              <div className="mb-3 h-2 w-16 rounded-full bg-accent/70" />

              <p className="text-sm leading-6 text-muted-foreground">
                Every interface needs explicit states — not just the happy path.
              </p>
            </div>

            {/* Button */}
            <Button
              className="w-full"
              loading={isLoading}
              success={isSuccess}
              disabled={isDisabled}
              variant={
                isHover || isFocus || isSuccess ? "primary" : "secondary"
              }
            >
              {!isLoading && !isSuccess && !isError && !isDisabled && (
                <>Submit feedback</>
              )}

              {isLoading && <>Submitting...</>}

              {isSuccess && <>Submitted</>}

              {isError && (
                <span className="flex items-center justify-center gap-2">
                  <CircleAlert className="size-4" />
                  Try again
                </span>
              )}

              {isDisabled && <>Unavailable</>}
            </Button>

            {/* Error message */}
            {isError && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -4 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                className="mt-3 flex items-center gap-2 text-xs text-destructive"
              >
                <CircleAlert className="size-3.5 shrink-0" />

                <span>Something went wrong. Please try again.</span>
              </motion.div>
            )}

            {/* Success message */}
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -4 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                className="mt-3 flex items-center gap-2 text-xs text-accent"
              >
                <CheckCircle2 className="size-3.5 shrink-0" />

                <span>Your feedback has been submitted.</span>
              </motion.div>
            )}

            {/* Focus hint */}
            {isFocus && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 text-xs text-accent"
              >
                Keyboard focus
              </motion.p>
            )}
          </motion.div>

          {/* State Progress */}
          <div className="mt-5">
            <div className="flex gap-1.5">
              {STATE_ORDER.map((state) => {
                const isActive = demoState === state;

                return (
                  <motion.div
                    key={state}
                    animate={{
                      opacity: isActive ? 1 : 0.35,
                      scaleY: isActive ? 1.2 : 1,
                    }}
                    transition={{ duration: 0.25 }}
                    className={`h-1.5 flex-1 rounded-full ${
                      isActive ? "bg-accent" : "bg-border"
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-2 flex justify-between">
              <span className="text-[10px] text-muted-foreground">
                Component lifecycle
              </span>

              <span className="font-mono text-[10px] text-muted-foreground">
                {STATE_ORDER.indexOf(demoState) + 1}/{STATE_ORDER.length}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.8,
          duration: 0.6,
        }}
        className="section-container mt-16 flex justify-center md:mt-24 lg:mt-32"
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
