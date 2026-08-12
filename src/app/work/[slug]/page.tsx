import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle,
  CircleAlert,
  CircleDashed,
  CircleOff,
  Clock3,
  Code2,
  GraduationCap,
  Inbox,
  Layers3,
  List,
  LoaderCircle,
  LucideIcon,
  Palette,
  Send,
  WifiOff,
  Workflow,
} from "lucide-react";

import { Header } from "@/components/Header";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/caseStudies";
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

interface WorkPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }: WorkPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
      description: "The requested case study could not be found.",
    };
  }

  return {
    title: `${study.title} — UI/UX & Design-to-Code Case Study`,
    description: study.tagline,

    keywords: [
      study.title,
      "UI/UX case study",
      "UI/UX engineering",
      "design system",
      "design tokens",
      "Figma",
      "React",
      "design-to-code",
      ...study.techStack,
    ],

    openGraph: {
      title: `${study.title} — UI/UX Case Study`,
      description: study.tagline,
      type: "article",
    },

    twitter: {
      card: "summary_large_image",
      title: `${study.title} — UI/UX Case Study`,
      description: study.tagline,
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIndex = CASE_STUDIES.findIndex(
    (item) => item.slug === study.slug,
  );

  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  const previousStudy =
    CASE_STUDIES[
      (currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length
    ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    headline: study.tagline,
    description: study.context,
    keywords: [
      "UI/UX",
      "Design System",
      "Design Tokens",
      "Design-to-Code",
      "Figma",
      "React",
      ...study.techStack,
    ].join(", "),
    creator: {
      "@type": "Person",
      name: "UI/UX Engineer",
    },
  };

  return (
    <>
      <Header />

      <main className="section-padding">
        {/* SEO structured data */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <div className="section-container max-w-5xl py-4">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to selected work
          </Link>

          <header className="relative mt-6 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-accent/10 via-surface to-surface p-6 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Case Study {String(currentIndex + 1).padStart(2, "0")}
                </p>

                <span className="h-px w-8 bg-accent/30" />

                <span className="text-xs text-muted-foreground">
                  {study.role.split(" — ")[0]}
                </span>
              </div>

              <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {study.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl">
                {study.tagline}
              </p>

              {/* Tech stack */}

              <div className="mt-7 flex flex-wrap gap-2">
                {study.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Role */}

              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-border/70 pt-6">
                <MetaItem label="Role" value={study.role} />

                <MetaItem label="Focus" value="Design → Code" />

                <MetaItem
                  label="States"
                  value={`${study.states.length} production states`}
                />
              </div>
            </div>
          </header>

          <section className="mt-8">
            <div className="grid overflow-hidden rounded-2xl border border-border sm:grid-cols-3">
              {study.results.slice(0, 3).map((result, index) => (
                <div
                  key={result}
                  className={cn(
                    "flex gap-3 bg-surface p-5 sm:p-6",
                    index > 0 &&
                      "border-t border-border sm:border-l sm:border-t-0",
                  )}
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {result}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* QUICK NAV */}

          <nav
            aria-label="Case study sections"
            className="mt-10 hidden overflow-x-auto border-y border-border py-3 md:block"
          >
            <div className="flex min-w-max items-center justify-center gap-6 text-xs font-medium text-muted-foreground">
              <a
                href="#context"
                className="transition-colors hover:text-accent"
              >
                Context
              </a>

              <a
                href="#constraints"
                className="transition-colors hover:text-accent"
              >
                Constraints
              </a>

              <a
                href="#process"
                className="transition-colors hover:text-accent"
              >
                Process
              </a>

              <a
                href="#design-code"
                className="transition-colors hover:text-accent"
              >
                Design → Code
              </a>

              <a href="#states" className="transition-colors hover:text-accent">
                States
              </a>

              <a
                href="#results"
                className="transition-colors hover:text-accent"
              >
                Results
              </a>
            </div>
          </nav>

          {/* =====================================================
              CONTENT
          ===================================================== */}

          <div className="mt-10 space-y-8">
            {/* CONTEXT */}

            <DetailBlock
              id="context"
              eyebrow="01"
              icon={<Briefcase className="h-4 w-4" />}
              title="Context & Problem"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <TextPanel label="Context" text={study.context} />

                <TextPanel label="Problem" text={study.problem} accent />
              </div>
            </DetailBlock>

            {/* CONSTRAINTS */}

            <DetailBlock
              id="constraints"
              eyebrow="02"
              icon={<List className="h-4 w-4" />}
              title="Constraints"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {study.constraints.map((item, index) => (
                  <div
                    key={item}
                    className="flex gap-4 rounded-2xl border border-border bg-muted/20 p-5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-[11px] font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="text-sm leading-6 text-muted-foreground">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </DetailBlock>

            {/* PROCESS */}

            <DetailBlock
              id="process"
              eyebrow="03"
              icon={<Workflow className="h-4 w-4" />}
              title="Process"
            >
              <div className="relative">
                <div className="absolute bottom-5 left-3.5 top-5 hidden w-px bg-border sm:block" />

                <ol className="space-y-4">
                  {study.process.map((step, index) => (
                    <li key={step} className="relative flex gap-4">
                      <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-surface text-[11px] font-semibold text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="rounded-2xl border border-border bg-muted/20 p-5">
                        <p className="text-sm leading-6 text-muted-foreground">
                          {step}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </DetailBlock>

            {/* DESIGN → CODE */}

            <DetailBlock
              id="design-code"
              eyebrow="04"
              icon={<Code2 className="h-4 w-4" />}
              title="Design → Code"
              description="How visual decisions become reusable implementation primitives."
            >
              <div className="grid gap-5 md:grid-cols-2">
                <ComparisonTable
                  icon={<Palette className="h-4 w-4" />}
                  title="Figma tokens"
                  rows={study.designTokens}
                  accent
                />

                <ComparisonTable
                  icon={<Code2 className="h-4 w-4" />}
                  title="CSS variables"
                  rows={study.cssVariables}
                />
              </div>
            </DetailBlock>

            {/* STATES */}

            <DetailBlock
              id="states"
              eyebrow="05"
              icon={<Layers3 className="h-4 w-4" />}
              title="States & Edge Cases"
              description="The interface is designed around system behavior, not just the happy path."
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {study.states.map((state) => (
                  <StateCard key={state.name} state={state} />
                ))}
              </div>
            </DetailBlock>

            {/* RESULTS + LEARNINGS */}

            <section id="results" className="grid gap-8 md:grid-cols-2">
              <DetailBlock
                eyebrow="06"
                icon={<CheckCircle className="h-4 w-4" />}
                title="Results"
              >
                <BulletList items={study.results} />
              </DetailBlock>

              <DetailBlock
                eyebrow="07"
                icon={<GraduationCap className="h-4 w-4" />}
                title="Key Learnings"
              >
                <BulletList items={study.learnings} />
              </DetailBlock>
            </section>
          </div>

          {/* NEXT PROJECT */}

          <section className="mt-12 border-t border-border pt-10">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Continue exploring
              </p>

              <span className="text-xs text-muted-foreground">
                {currentIndex + 1} / {CASE_STUDIES.length}
              </span>
            </div>

            <nav
              aria-label="Case study navigation"
              className="mt-12 border-t border-border pt-8"
            >
              <div className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4">
                {previousStudy ? (
                  <ProjectNavigation
                    label="Previous project"
                    study={previousStudy}
                    direction="previous"
                  />
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextStudy ? (
                  <ProjectNavigation
                    label="Next project"
                    study={nextStudy}
                    direction="next"
                  />
                ) : null}
              </div>
            </nav>
          </section>

          {/* =====================================================
              BACK CTA
          ===================================================== */}

          <div className="mt-10 flex justify-center pb-12">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-foreground transition-all hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to selected work
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

/* ===============================================================
   META ITEM
================================================================ */

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}

/* ===============================================================
   DETAIL BLOCK
================================================================ */

function DetailBlock({
  id,
  eyebrow,
  title,
  description,
  icon,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-3xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          {icon}
        </div>

        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
              {eyebrow}
            </span>

            <span className="h-px w-5 bg-border" />

            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              {title}
            </h2>
          </div>

          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          )}
        </div>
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
        "rounded-2xl border p-5 sm:p-6",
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
            state.name === "success" && "animate-bounce",
            state.name === "error" &&
              "animate-[ping_1.2s_cubic-bezier(0,0,0.5,1)_infinite]",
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
  accent = false,
}: {
  title: string;
  icon?: React.ReactNode;
  rows: {
    token?: string;
    variable?: string;
    value: string;
  }[];
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border",
        accent ? "border-accent/20" : "border-border",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between border-b px-5 py-4",
          accent
            ? "border-accent/10 bg-accent/[0.04]"
            : "border-border bg-muted/20",
        )}
      >
        <div className="flex items-center gap-2">
          <span className="text-accent">{icon}</span>

          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
            {title}
          </p>
        </div>

        <span className="text-[10px] text-muted-foreground">
          {rows.length} items
        </span>
      </div>

      <div className="max-h-[520px] overflow-auto bg-surface p-4 sidebar-custom">
        <div className="space-y-2">
          {rows.map((row) => {
            const key = row.token ?? row.variable ?? "";

            return (
              <div
                key={key}
                className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border/60 pb-2 text-sm last:border-0 last:pb-0"
              >
                <code className="min-w-0 break-all text-xs text-foreground">
                  {key}
                </code>

                <span className="flex max-w-[200px] items-center justify-end gap-1 text-right text-xs leading-5 text-muted-foreground">
                  {row.value}

                  <span
                    className="h-3 w-3 shrink-0 rounded-sm border border-border"
                    style={{ backgroundColor: row.value }}
                  />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ===============================================================
   BULLET LIST
================================================================ */

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-6 text-muted-foreground"
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
            <Check className="h-3 w-3" strokeWidth={2.5} />
          </span>

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ===============================================================
   PROJECT NAVIGATION
================================================================ */

function ProjectNavigation({
  label,
  study,
  direction,
}: {
  label: string;
  study: CaseStudy;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/work/${study.slug}`}
      aria-label={`${label}: ${study.title}`}
      className={cn(
        "group block min-w-0 rounded-2xl border border-border bg-surface",
        "p-4 sm:p-5",
        "transition-all duration-200",
        "hover:border-accent/40 hover:bg-accent/[0.025]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isNext && "sm:text-right",
      )}
    >
      {/* Direction label */}
      <p
        className={cn(
          "text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
          isNext && "sm:text-right",
        )}
      >
        {label}
      </p>

      {/* Content */}
      <div
        className={cn(
          "mt-3 flex min-w-0 items-center gap-3",
          isNext && "sm:justify-end",
        )}
      >
        {/* Previous arrow */}
        {!isNext && (
          <ArrowLeft
            aria-hidden="true"
            className={cn(
              "h-4 w-4 shrink-0 text-muted-foreground",
              "transition-all duration-200",
              "group-hover:-translate-x-1 group-hover:text-accent",
            )}
          />
        )}

        {/* Project information */}
        <div
          className={cn(
            "min-w-0 flex-1",
            isNext && "sm:flex-none sm:max-w-[85%]",
          )}
        >
          <p
            className={cn(
              "font-medium leading-snug text-foreground",
              "break-words",
            )}
          >
            {study.title}
          </p>

          <p
            className={cn(
              "mt-1 text-xs leading-relaxed text-muted-foreground",
              "line-clamp-1",
            )}
          >
            {study.tagline}
          </p>
        </div>

        {/* Next arrow */}
        {isNext && (
          <ArrowRight
            aria-hidden="true"
            className={cn(
              "h-4 w-4 shrink-0 text-muted-foreground",
              "transition-all duration-200",
              "group-hover:translate-x-1 group-hover:text-accent",
            )}
          />
        )}
      </div>
    </Link>
  );
}
