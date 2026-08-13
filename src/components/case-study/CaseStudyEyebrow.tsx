interface CaseStudyEyebrowProps {
  index: number;
  roleLabel: string;
}

export function CaseStudyEyebrow({ index, roleLabel }: CaseStudyEyebrowProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        Case Study {String(index + 1).padStart(2, "0")}
      </p>
      <span className="h-px w-8 bg-accent/30" />
      <span className="text-xs text-muted-foreground">{roleLabel}</span>
    </div>
  );
}
