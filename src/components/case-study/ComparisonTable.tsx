import type { ReactNode } from "react";
import type { CSSVariable, DesignToken } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

export type ComparisonRow = { key: string; value: string };

export function toTokenRows(tokens: DesignToken[]): ComparisonRow[] {
  return tokens.map((t) => ({ key: t.token, value: t.value }));
}

export function toVariableRows(vars: CSSVariable[]): ComparisonRow[] {
  return vars.map((v) => ({ key: v.variable, value: v.value }));
}

function isHexColor(value: string) {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value.trim());
}

interface ComparisonTableProps {
  title: string;
  icon?: ReactNode;
  rows: ComparisonRow[];
  variant?: "preview" | "full";
  accent?: boolean;
  total?: number;
}

export function ComparisonTable({
  title,
  icon,
  rows,
  variant = "preview",
  accent = false,
  total,
}: ComparisonTableProps) {
  const isFull = variant === "full";

  if (isFull) {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-2xl border",
          accent ? "border-accent/30" : "border-border"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between border-b px-5 py-4",
            accent
              ? "border-accent/15 bg-accent/5"
              : "border-border bg-muted/30"
          )}
        >
          <div className="flex items-center gap-2">
            <span className="text-accent">{icon}</span>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
              {title}
            </p>
          </div>
          <span className="text-[10px] text-muted-foreground">
            {rows.length} items
          </span>
        </div>
        <div className="max-h-[520px] overflow-auto bg-surface p-4 sidebar-custom">
          <ComparisonRows rows={rows} breakAll />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-muted/30 p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {icon ? <span className="text-accent">{icon}</span> : null}
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {title}
          </p>
        </div>
        {total !== undefined ? (
          <span className="rounded-full bg-background px-2 py-0.5 text-[10px] text-muted-foreground">
            {total} tokens
          </span>
        ) : null}
      </div>
      <ComparisonRows rows={rows} />
      {total !== undefined && total > rows.length ? (
        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          + {total - rows.length} more tokens
        </p>
      ) : null}
    </div>
  );
}

function ComparisonRows({
  rows,
  breakAll = false,
}: {
  rows: ComparisonRow[];
  breakAll?: boolean;
}) {
  return (
    <div className="space-y-2">
      {rows.map((row) => (
        <div
          key={row.key}
          className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-border/70 pb-2 text-sm last:border-0 last:pb-0"
        >
          <code
            className={cn(
              "min-w-0 text-xs text-foreground",
              breakAll ? "break-all" : "truncate"
            )}
          >
            {row.key}
          </code>
          <span className="flex max-w-[200px] items-center justify-end gap-1.5 text-right text-xs leading-5 text-muted-foreground">
            {row.value}
            {isHexColor(row.value) ? (
              <span
                className="h-3 w-3 shrink-0 rounded-sm border border-border"
                style={{ backgroundColor: row.value }}
                aria-hidden="true"
              />
            ) : null}
          </span>
        </div>
      ))}
    </div>
  );
}
