"use client";

import { ArrowUp } from "lucide-react";
import { cn, scrollToTop } from "@/lib/utils";
import { useEffect, useState } from "react";

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={cn(
        "fixed right-5 bottom-5 z-40",
        "inline-flex h-10 w-10 items-center justify-center",
        "rounded-full border border-border",
        "bg-surface/90 text-foreground backdrop-blur-md",
        "shadow-sm",
        "transition-all duration-300",
        "hover:border-accent/40 hover:bg-accent-muted/30 hover:text-accent",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "focus-visible:outline-accent",
        "sm:right-6 sm:bottom-6",
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-95 opacity-0",
      )}
    >
      <ArrowUp className="h-4 w-4 animate-bounce" />
    </button>
  );
}
