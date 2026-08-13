interface TechStackBadgesProps {
  items: string[];
  className?: string;
}

export function TechStackBadges({ items, className }: TechStackBadgesProps) {
  return (
    <div className={className ?? "flex flex-wrap gap-2"}>
      {items.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}
