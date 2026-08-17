import Image from "next/image";
import { Author } from "../../public";
import { ArrowUpRight } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="section-padding scroll-mt-16 bg-muted/30">
      <div className="section-container">
        <p className="section-label">About</p>
        <h2 className="section-title">From FE Dev to UI/UX</h2>

        <div className="mt-12 space-y-2 text-base leading-8 text-muted-foreground">
          <p>
            I&apos;m a{" "}
            <span className="font-medium text-foreground">
              Frontend Developer and UI/UX Engineer
            </span>{" "}
            focused on building modern, accessible, and scalable web interfaces.
          </p>

          <p>
            My experience with Frontend systems helps me turn Figma designs into
            polished, production-ready products.
          </p>

          <p>
            I care about{" "}
            <span className="font-medium text-foreground">
              design systems, component states, and meaningful interactions
            </span>{" "}
            — creating experiences that look good and work well.
          </p>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="mb-6 flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              How I work
            </span>

            <ArrowUpRight className="size-4 text-muted-foreground" />
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="space-y-2 border border-border p-3 rounded-md">
              <span className="font-mono text-xs text-primary">01</span>

              <h3 className="font-semibold text-foreground">Think in states</h3>

              <p className="text-sm leading-6 text-muted-foreground">
                Design for loading, empty, error, and edge cases.
              </p>
            </div>

            <div className="space-y-2 border border-border p-3 rounded-md">
              <span className="font-mono text-xs text-primary">02</span>

              <h3 className="font-semibold text-foreground">Build systems</h3>

              <p className="text-sm leading-6 text-muted-foreground">
                Keep Figma, components, and code consistent.
              </p>
            </div>

            <div className="space-y-2 border border-border p-3 rounded-md">
              <span className="font-mono text-xs text-primary">03</span>

              <h3 className="font-semibold text-foreground">
                Design with intent
              </h3>

              <p className="text-sm leading-6 text-muted-foreground">
                Use interaction and motion to improve usability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
