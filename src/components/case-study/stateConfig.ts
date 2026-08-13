import {
  CircleAlert,
  CircleDashed,
  CircleOff,
  Clock3,
  Check,
  Inbox,
  LoaderCircle,
  LucideIcon,
  Send,
  WifiOff,
} from "lucide-react";
import type { CaseStudyState } from "@/data/caseStudies";

export const STATE_COLORS: Record<CaseStudyState, string> = {
  default: "border-accent/40 bg-accent-muted/40 text-accent",
  loading: "border-border bg-muted skeleton-shimmer text-muted-foreground",
  sending: "border-info/40 bg-info-muted/60 text-info",
  success: "border-success/40 bg-success-muted/60 text-success",
  error: "border-error/40 bg-error-muted/60 text-error",
  offline: "border-offline/40 bg-offline-muted/60 text-offline",
  empty: "border-empty/40 bg-empty-muted/60 text-empty",
  disabled: "border-border bg-muted/60 text-muted-foreground",
  pending: "border-pending/40 bg-pending-muted/60 text-pending",
};

export const STATE_ICONS: Record<CaseStudyState, LucideIcon> = {
  default: CircleDashed,
  loading: LoaderCircle,
  sending: Send,
  success: Check,
  error: CircleAlert,
  offline: WifiOff,
  empty: Inbox,
  disabled: CircleOff,
  pending: Clock3,
};

export function stateIconClass(state: CaseStudyState): string {
  switch (state) {
    case "loading":
      return "animate-spin";
    case "sending":
    case "pending":
      return "animate-pulse";
    case "success":
      return "animate-bounce";
    case "error":
      return "animate-[ping_1.2s_cubic-bezier(0,0,0.5,1)_infinite]";
    default:
      return "";
  }
}
