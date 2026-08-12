"use client";

import Link from "next/link";
import { Download, Github, Linkedin, Mail, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";

const SOCIAL_LINKS = [
  {
    label: "Email",
    href: "mailto:vien03.work@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vudinhvien03/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/8vien8",
    icon: Github,
  },
  {
    label: "Zalo",
    href: "https://zalo.me/84965209565",
    icon: Smartphone,
  },
];

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-border pt-10 md:pt-14"
    >
      <div className="section-container">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-accent/10 via-surface to-surface p-8 sm:p-10">
          <p className="section-label">Contact</p>
          <h2 className="section-title">
            Let&apos;s build thoughtful interfaces
          </h2>
          <p className="section-description">
            Open to full-time UI/UX Engineer and Design Engineer roles. I bring
            production frontend experience and a growing UI/UX craft — ready to
            own features from wireframe to shipped component.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <Button size="lg" onClick={() => window.open("/cv.pdf", "_blank")}>
              <Download className="h-4 w-4" />
              Download CV (PDF)
            </Button>
          </div>
        </div>

        <div className="mt-4 md:mt-2 w-[calc(100%-20px)] lg:max-w-full m-auto relative z-10 inset-0 flex items-end justify-center pointer-events-none select-none">
          <h2 className="leading-none max-h-fit opacity-40 text-center text-[15vw] lg:text-[10rem] xl:text-[13rem] font-extrabold bg-clip-text text-transparent bg-gradient-to-t from-accent/20 dark:from-neutral-950 to-accent/80 dark:to-neutral-400/50 inset-x-0 text-nowrap">
            Vien - DeSi
          </h2>
        </div>
        <p className="mt-6 py-2 text-center text-sm text-muted-foreground">
          © 2026 Vien Vu. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
