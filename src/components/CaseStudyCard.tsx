"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleAlert,
  CircleDashed,
  CircleOff,
  Clock3,
  Code2,
  Inbox,
  Layers3,
  LoaderCircle,
  LucideIcon,
  Palette,
  Send,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import type { CaseStudy, CaseStudyState } from "@/data/caseStudies";

import { cn } from "@/lib/utils";

const STATE_COLORS: Record<CaseStudyState, string> = {
  default: "border-accent/30 bg-accent-muted/30 text-accent",

  loading: "border-border bg-muted skeleton-shimmer text-muted-foreground",

  sending: "border-info/30 bg-info-muted/50 text-info",

  success: "border-success/30 bg-success-muted/50 text-success",

  error: "border-error/30 bg-error-muted/50 text-error",

  offline: "border-offline/30 bg-offline-muted/50 text-offline",

  empty: "border-empty/30 bg-empty-muted/50 text-empty",

  disabled: "border-border bg-muted/60 text-muted-foreground",

  pending: "border-pending/30 bg-pending-muted/50 text-pending",
};

const STATE_ICONS: Record<CaseStudyState, LucideIcon> = {
  default: CircleDashed,
  loading: LoaderCircle,
  sending: Send,
  success: Check,
  error: CircleAlert,
  offline: WifiOff,
  empty: Inbox,
  disabled: CircleOff,
  pending: Clock3,
};

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const [expanded, setExpanded] = useState(false);

  const visibleTokens = study.designTokens.slice(0, 8);
  const visibleVariables = study.cssVariables.slice(0, 8);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      className="group overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-black/5"
    >
      {/* =========================================================
          HEADER
      ========================================================= */}

      <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-accent/10 via-transparent to-transparent p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Case Study {String(index + 1).padStart(2, "0")}
                </p>

                <span className="h-px w-8 bg-accent/30" />

                <span className="text-xs text-muted-foreground">
                  {study.role.split(" — ")[0]}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                {study.title}
              </h3>

              <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {study.tagline}
              </p>
            </div>

            <Link
              href={`/work/${study.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border bg-background/70 px-3.5 py-2 text-sm font-medium text-foreground transition-all hover:border-accent hover:text-accent"
            >
              Full case study
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Tech stack */}

          <div className="mt-6 flex flex-wrap gap-2">
            {study.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-background/80 px-3 py-1 text-xs text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Role */}

          <p className="mt-4 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Role:</span>{" "}
            {study.role}
          </p>
        </div>
      </div>

      {/* =========================================================
          KEY OUTCOMES
      ========================================================= */}

      <div className="grid border-b border-border sm:grid-cols-3">
        {study.results.slice(0, 3).map((result, resultIndex) => (
          <div
            key={result}
            className={cn(
              "flex gap-3 p-5 sm:p-6",
              resultIndex !== 0 &&
                "border-t border-border sm:border-l sm:border-t-0",
            )}
          >
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {result}
            </p>
          </div>
        ))}
      </div>

      {/* =========================================================
          EXPAND CONTROL
      ========================================================= */}

      <div className="p-6 sm:p-8">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className={cn(
            "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all",
            "border-border hover:border-accent/40 hover:bg-accent/[0.03]",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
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
              expanded && "rotate-180",
            )}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="overflow-hidden"
            >
              <div className="space-y-10 pt-8">
                {/* =================================================
                    CONTEXT
                ================================================= */}

                <Block
                  icon={<Sparkles className="h-4 w-4" />}
                  title="Context & Problem"
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <TextPanel label="Context" text={study.context} />

                    <TextPanel label="Problem" text={study.problem} accent />
                  </div>
                </Block>

                {/* =================================================
                    CONSTRAINTS
                ================================================= */}

                <Block
                  icon={<Layers3 className="h-4 w-4" />}
                  title="Constraints"
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    {study.constraints.map((item) => (
                      <div
                        key={item}
                        className="flex gap-3 rounded-xl border border-border bg-muted/20 p-4"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </Block>

                {/* =================================================
                    PROCESS
                ================================================= */}

                <Block icon={<Sparkles className="h-4 w-4" />} title="Process">
                  <ol className="grid gap-4 md:grid-cols-2">
                    {study.process.map((step, stepIndex) => (
                      <li
                        key={step}
                        className="flex gap-4 rounded-xl border border-border bg-muted/20 p-4"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                          {String(stepIndex + 1).padStart(2, "0")}
                        </span>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </Block>

                {/* =================================================
                    DESIGN → CODE
                ================================================= */}

                <Block
                  icon={<Code2 className="h-4 w-4" />}
                  title="Design → Code"
                >
                  <div className="grid gap-4 md:grid-cols-2">
                    <ComparisonTable
                      icon={<Palette className="h-3.5 w-3.5" />}
                      title="Figma tokens"
                      rows={visibleTokens.map((item) => ({
                        key: item.token,
                        value: item.value,
                      }))}
                      total={study.designTokens.length}
                    />

                    <ComparisonTable
                      icon={<Code2 className="h-3.5 w-3.5" />}
                      title="CSS variables"
                      rows={visibleVariables.map((item) => ({
                        key: item.variable,
                        value: item.value,
                      }))}
                      total={study.cssVariables.length}
                    />
                  </div>
                </Block>

                {/* =================================================
                    STATES
                ================================================= */}

                <Block
                  icon={<Layers3 className="h-4 w-4" />}
                  title="States & Edge Cases"
                >
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {study.states.map((state) => (
                      <StateCard key={state.name} state={state} />
                    ))}
                  </div>
                </Block>

                {/* =================================================
                    RESULTS + LEARNINGS
                ================================================= */}

                <div className="grid gap-8 md:grid-cols-2">
                  <Block icon={<Check className="h-4 w-4" />} title="Results">
                    <BulletList items={study.results} />
                  </Block>

                  <Block
                    icon={<Sparkles className="h-4 w-4" />}
                    title="Key Learnings"
                  >
                    <BulletList items={study.learnings} />
                  </Block>
                </div>

                {/* =================================================
                    CTA
                ================================================= */}

                <div className="flex flex-col gap-4 rounded-2xl border border-accent/20 bg-accent/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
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
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

/* ===============================================================
   BLOCK
================================================================ */

function Block({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        {icon && <span className="text-accent">{icon}</span>}

        <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
          {title}
        </h4>
      </div>

      {children}
    </section>
  );
}

/* ===============================================================
   TEXT PANEL
================================================================ */

function TextPanel({
  label,
  text,
  accent = false,
}: {
  label: string;
  text: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5",
        accent
          ? "border-accent/20 bg-accent/[0.035]"
          : "border-border bg-muted/20",
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>

      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
    </div>
  );
}

/* ===============================================================
   STATE CARD
================================================================ */

function StateCard({ state }: { state: CaseStudy["states"][number] }) {
  const stateColor = STATE_COLORS[state.name];
  const StateIcon = STATE_ICONS[state.name];

  return (
    <div
      className={cn(
        "rounded-2xl border p-4 transition-transform duration-200",
        "hover:-translate-y-0.5",
        stateColor,
      )}
    >
      <div className="flex items-center gap-2.5">
        <StateIcon
          className={cn(
            "h-4 w-4 shrink-0",
            state.name === "loading" && "animate-spin",
            state.name === "sending" && "animate-pulse",
            state.name === "pending" && "animate-pulse",
            state.name === "success" && "animate-pulse",
          )}
          aria-hidden="true"
        />

        <p className="text-xs font-semibold uppercase tracking-wide">
          {state.name}
        </p>
      </div>

      <p className="mt-2 text-sm leading-relaxed opacity-90">
        {state.description}
      </p>
    </div>
  );
}

/* ===============================================================
   COMPARISON TABLE
================================================================ */

function ComparisonTable({
  title,
  icon,
  rows,
  total,
}: {
  title: string;
  icon?: ReactNode;
  rows: {
    key: string;
    value: string;
  }[];
  total?: number;
}) {
  return (
    <div className="rounded-2xl border border-border bg-muted/20 p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {icon && <span className="text-accent">{icon}</span>}

          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {title}
          </p>
        </div>

        {total !== undefined && (
          <span className="rounded-full bg-background px-2 py-0.5 text-[10px] text-muted-foreground">
            {total} tokens
          </span>
        )}
      </div>

      <div className="space-y-2">
        {rows.map((row) => (
          <div
            key={row.key}
            className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-border/70 pb-2 text-sm last:border-0 last:pb-0"
          >
            <code className="min-w-0 truncate text-xs text-foreground">
              {row.key}
            </code>

            <span className="max-w-[180px] truncate text-right text-xs text-muted-foreground">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {total !== undefined && total > rows.length && (
        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          + {total - rows.length} more tokens
        </p>
      )}
    </div>
  );
}

/* ===============================================================
   BULLET LIST
================================================================ */

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
