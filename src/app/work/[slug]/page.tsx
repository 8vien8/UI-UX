import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyEyebrow } from "@/components/case-study/CaseStudyEyebrow";
import { CaseStudySections } from "@/components/case-study/CaseStudySections";
import { MetaItem } from "@/components/case-study/MetaItem";
import { ProjectNavigation } from "@/components/case-study/ProjectNavigation";
import { ProjectOverviewBar } from "@/components/case-study/ProjectOverviewBar";
import { ResultsHighlight } from "@/components/case-study/ResultsHighlight";
import { TechStackBadges } from "@/components/case-study/TechStackBadges";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/caseStudies";
import {
  caseStudyJsonLd,
  caseStudyMetadata,
} from "@/lib/seo";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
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

  return caseStudyMetadata(study);
}

const SECTION_LINKS = [
  { href: "#context", label: "Context" },
  { href: "#constraints", label: "Constraints" },
  { href: "#layout-overview", label: "Layout" },
  { href: "#process", label: "Process" },
  { href: "#design-code", label: "Design → Code" },
  { href: "#accessibility", label: "Accessibility" },
  { href: "#states", label: "States" },
  { href: "#timeline", label: "Timeline" },
  { href: "#results", label: "Results" },
];

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === study.slug);
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];
  const previousStudy =
    CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];

  return (
    <>
      <JsonLd data={caseStudyJsonLd(study, currentIndex)} />
      <Header />

      <main className="section-padding">
        <div className="section-container max-w-5xl py-4">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to selected work
          </Link>

          <header className="relative mt-6 overflow-hidden rounded-3xl border border-border gradient-hero p-6 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-accent-secondary/15 blur-3xl" />

            <div className="relative">
              <CaseStudyEyebrow
                index={currentIndex}
                roleLabel={study.role.split(" — ")[0]}
              />

              <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {study.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl">
                {study.tagline}
              </p>

              <TechStackBadges items={study.techStack} className="mt-7 flex flex-wrap gap-2" />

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
            <ResultsHighlight results={study.results} />
          </section>

          <section className="mt-8">
            <ProjectOverviewBar study={study} />
          </section>

          <nav
            aria-label="Case study sections"
            className="mt-10 hidden overflow-x-auto border-y border-border py-3 md:block"
          >
            <div className="flex min-w-max items-center justify-center gap-6 text-xs font-medium text-muted-foreground">
              {SECTION_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="mt-10">
            <CaseStudySections study={study} mode="page" />
          </div>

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
              className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4"
            >
              <ProjectNavigation
                label="Previous project"
                study={previousStudy}
                direction="previous"
              />
              <ProjectNavigation
                label="Next project"
                study={nextStudy}
                direction="next"
              />
            </nav>
          </section>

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
