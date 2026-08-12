"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn, scrollToSection } from "@/lib/utils";
import { useTheme } from "@/components/ThemeProvider";
import { usePathname } from "next/navigation";

export function Header() {
  const activeSection = useActiveSection();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/80 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="section-container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight text-foreground"
          onClick={() => {
            if (isHomePage) {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }
          }}
        >
          Vien<span className="text-accent">DeSi</span>
        </Link>

        {/* Desktop navigation — only Home */}
        {isHomePage && (
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "rounded-lg px-3 py-2 transition-colors",
                  activeSection === item.id
                    ? "bg-accent-muted/50 font-medium text-accent"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-surface/40 text-foreground hover:text-accent transition-colors hover:border-accent/40"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Mobile menu — only Home */}
          {isHomePage && (
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile navigation — only Home */}
      {isHomePage && mobileOpen ? (
        <nav
          className="border-t border-border bg-background/95 px-5 py-4 backdrop-blur-md md:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "w-full rounded-lg px-3 py-3 text-left text-sm",
                    activeSection === item.id
                      ? "bg-accent-muted/50 font-medium text-accent"
                      : "text-muted-foreground",
                  )}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
