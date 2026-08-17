import {
  Briefcase,
  CheckCircle,
  Code2,
  GraduationCap,
  Layers3,
  Layout,
  List,
  Palette,
  Shield,
  Timer,
  Workflow,
} from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";
import { BulletList } from "./BulletList";
import { CaseStudySection } from "./CaseStudySection";
import { ConstraintsList } from "./ConstraintsList";
import {
  ComparisonTable,
  toTokenRows,
  toVariableRows,
} from "./ComparisonTable";
import { ProcessList } from "./ProcessList";
import { StateCard } from "./StateCard";
import { TextPanel } from "./TextPanel";
import { LayoutOverviewSection } from "./LayoutOverviewSection";
import { AccessibilitySection } from "./AccessibilitySection";
import { ProjectTimelineSection } from "./ProjectTimelineSection";

const TOKEN_PREVIEW_LIMIT = 8;

interface CaseStudySectionsProps {
  study: CaseStudy;
  mode: "card" | "page";
}

export function CaseStudySections({ study, mode }: CaseStudySectionsProps) {
  const isPage = mode === "page";
  const sectionVariant = isPage ? "panel" : "inline";
  const processVariant = isPage ? "timeline" : "grid";
  const constraintsVariant = isPage ? "numbered" : "grid";
  const bulletVariant = isPage ? "detailed" : "compact";

  const tokenRows = isPage
    ? study.designTokens
    : study.designTokens.slice(0, TOKEN_PREVIEW_LIMIT);
  const variableRows = isPage
    ? study.cssVariables
    : study.cssVariables.slice(0, TOKEN_PREVIEW_LIMIT);

  return (
    <div className={isPage ? "space-y-8" : "space-y-10"}>
      <CaseStudySection
        id={isPage ? "context" : undefined}
        eyebrow={isPage ? "01" : undefined}
        variant={sectionVariant}
        icon={<Briefcase className="h-4 w-4" />}
        title="Context & Problem"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <TextPanel label="Context" text={study.context} />
          <TextPanel label="Problem" text={study.problem} accent />
        </div>
      </CaseStudySection>

      <CaseStudySection
        id={isPage ? "constraints" : undefined}
        eyebrow={isPage ? "02" : undefined}
        variant={sectionVariant}
        icon={<List className="h-4 w-4" />}
        title="Constraints"
      >
        <ConstraintsList items={study.constraints} variant={constraintsVariant} />
      </CaseStudySection>

      {/* NEW: Layout Overview — page mode only */}
      {isPage && (
        <CaseStudySection
          id="layout-overview"
          eyebrow="03"
          variant="panel"
          icon={<Layout className="h-4 w-4" />}
          title="Layout Overview"
          description="How the interface adapts across mobile, tablet, and desktop breakpoints."
        >
          <LayoutOverviewSection layouts={study.layoutOverview} />
        </CaseStudySection>
      )}

      <CaseStudySection
        id={isPage ? "process" : undefined}
        eyebrow={isPage ? "04" : undefined}
        variant={sectionVariant}
        icon={<Workflow className="h-4 w-4" />}
        title="Process"
      >
        <ProcessList steps={study.process} variant={processVariant} />
      </CaseStudySection>

      <CaseStudySection
        id={isPage ? "design-code" : undefined}
        eyebrow={isPage ? "05" : undefined}
        variant={sectionVariant}
        icon={<Code2 className="h-4 w-4" />}
        title="Design → Code"
        description={
          isPage
            ? "How visual decisions become reusable implementation primitives."
            : undefined
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <ComparisonTable
            icon={<Palette className={isPage ? "h-4 w-4" : "h-3.5 w-3.5"} />}
            title="Figma tokens"
            rows={toTokenRows(tokenRows)}
            variant={isPage ? "full" : "preview"}
            accent={isPage}
            total={isPage ? undefined : study.designTokens.length}
          />
          <ComparisonTable
            icon={<Code2 className={isPage ? "h-4 w-4" : "h-3.5 w-3.5"} />}
            title="CSS variables"
            rows={toVariableRows(variableRows)}
            variant={isPage ? "full" : "preview"}
            total={isPage ? undefined : study.cssVariables.length}
          />
        </div>
      </CaseStudySection>

      {/* NEW: Accessibility — page mode only */}
      {isPage && (
        <CaseStudySection
          id="accessibility"
          eyebrow="06"
          variant="panel"
          icon={<Shield className="h-4 w-4" />}
          title="Accessibility"
          description="Standards and practices applied to ensure inclusive, usable interfaces."
        >
          <AccessibilitySection accessibility={study.accessibility} />
        </CaseStudySection>
      )}

      <CaseStudySection
        id={isPage ? "states" : undefined}
        eyebrow={isPage ? "07" : undefined}
        variant={sectionVariant}
        icon={<Layers3 className="h-4 w-4" />}
        title="States & Edge Cases"
        description={
          isPage
            ? "The interface is designed around system behavior, not just the happy path."
            : undefined
        }
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {study.states.map((state) => (
            <StateCard key={state.name} state={state} />
          ))}
        </div>
      </CaseStudySection>

      {/* NEW: Project Timeline — page mode only */}
      {isPage && (
        <CaseStudySection
          id="timeline"
          eyebrow="08"
          variant="panel"
          icon={<Timer className="h-4 w-4" />}
          title="Project Timeline"
          description="Key phases from research through implementation and validation."
        >
          <ProjectTimelineSection timeline={study.timeline} />
        </CaseStudySection>
      )}

      {isPage ? (
        <section id="results" className="grid gap-8 md:grid-cols-2">
          <CaseStudySection
            eyebrow="09"
            variant="panel"
            icon={<CheckCircle className="h-4 w-4" />}
            title="Results"
          >
            <BulletList items={study.results} variant={bulletVariant} />
          </CaseStudySection>
          <CaseStudySection
            eyebrow="10"
            variant="panel"
            icon={<GraduationCap className="h-4 w-4" />}
            title="Key Learnings"
          >
            <BulletList items={study.learnings} variant={bulletVariant} />
          </CaseStudySection>
        </section>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <CaseStudySection
            variant="inline"
            icon={<CheckCircle className="h-4 w-4" />}
            title="Results"
          >
            <BulletList items={study.results} variant={bulletVariant} />
          </CaseStudySection>
          <CaseStudySection
            variant="inline"
            icon={<GraduationCap className="h-4 w-4" />}
            title="Key Learnings"
          >
            <BulletList items={study.learnings} variant={bulletVariant} />
          </CaseStudySection>
        </div>
      )}
    </div>
  );
}

