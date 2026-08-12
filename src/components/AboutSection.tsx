import Image from "next/image";
import { Author } from "../../public";

export function AboutSection() {
  return (
    <section id="about" className="section-padding scroll-mt-16 bg-muted/30">
      <div className="section-container">
        <p className="section-label">About</p>

        <h2 className="section-title">From FE Dev to UI/UX</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px] lg:items-start">
          {/* Content */}
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              I started as a frontend developer shipping production features —
              forms, dashboards, and auth flows: the unglamorous essentials
              users rely on every day. That hands-on experience taught me what
              design school alone couldn&apos;t: interfaces break down when edge
              cases and component states are treated as an afterthought.
            </p>

            <p>
              Over time, I found myself drawn deeper into design systems, user
              flows, and the micro-decisions that give software its cohesion.
              Today, I work as a UI/UX Engineer — bridging design and
              engineering by designing with technical constraints in mind and
              writing code that preserves design intent.
            </p>

            <p>
              My philosophy is simple: map state logic before polishing pixels,
              sync design tokens between Figma and CSS, and use
              micro-interactions to inform rather than decorate. I&apos;m
              looking to join a team that values both design craft and frontend
              rigor.
            </p>
          </div>

          {/* Portrait */}
          <div className="lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border bg-surface p-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted pointer-events-none">
                <Image
                  src={Author}
                  alt="Portrait of Vien Vu"
                  fill
                  priority
                  sizes="(max-width: 1024px) 280px, 280px"
                  className="object-cover"
                />
              </div>
              <span className="mt-3 flex items-center justify-center gap-2">
                <span className="font-medium text-foreground">Vien Vu</span>

                <span className="text-muted-foreground">—</span>

                <span className="text-sm text-muted-foreground">
                  UI/UX Engineer
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
