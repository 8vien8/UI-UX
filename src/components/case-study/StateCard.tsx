import type { CaseStudyStateItem } from "@/data/caseStudies";
import { cn } from "@/lib/utils";
import { STATE_COLORS, STATE_ICONS, stateIconClass } from "./stateConfig";

export function StateCard({ state }: { state: CaseStudyStateItem }) {
  const StateIcon = STATE_ICONS[state.name];

  return (
    <div
      className={cn(
        "rounded-2xl border p-4 transition-transform duration-200 hover:-translate-y-0.5",
        STATE_COLORS[state.name]
      )}
    >
      <div className="flex items-center gap-2.5">
        <StateIcon
          className={cn("h-4 w-4 shrink-0", stateIconClass(state.name))}
          aria-hidden="true"
        />
        <p className="text-xs font-semibold uppercase tracking-wide">
          {state.name}
        </p>
      </div>
      <p className="mt-2 text-sm leading-relaxed opacity-90">
        {state.description}
      </p>
    </div>
  );
}
