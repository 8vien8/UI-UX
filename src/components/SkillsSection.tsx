const DESIGN_SKILLS = [
  "Figma",
  "Design tokens & design systems",
  "Wireframing & user flows",
  "Foundations of design thinking",
];

const ENGINEERING_SKILLS = [
  "React / Next.js / TypeScript",
  "Framer Motion & animation",
  "Accessibility (WCAG basics)",
  "State management (Zustand / TanStack Query)",
];

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding scroll-mt-16">
      <div className="section-container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">Design craft meets frontend execution</h2>
        <p className="section-description">
          I work across both sides of the handoff — defining systems in design
          tools and implementing them with production-grade code.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <SkillColumn
            title="Design"
            items={DESIGN_SKILLS}
            accent="from-accent/20"
          />
          <SkillColumn
            title="Engineering"
            items={ENGINEERING_SKILLS}
            accent="from-foreground/10"
          />
        </div>
      </div>
    </section>
  );
}

function SkillColumn({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${accent} to-transparent`}
      />
      <h3 className="relative text-xl font-semibold">{title}</h3>
      <ul className="relative mt-6 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/60 px-4 py-3 text-sm text-muted-foreground"
          >
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
