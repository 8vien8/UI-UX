import { cn } from "@/lib/utils";

export type DeviceType = "mobile" | "tablet" | "desktop";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-md skeleton-shimmer", className)}
    />
  );
}

interface DeviceSkeletonProps {
  device: DeviceType;
  compact?: boolean;
  className?: string;
}

export function DeviceSkeleton({
  device,
  compact = false,
  className,
}: DeviceSkeletonProps) {
  /**
   * =========================================================
   * MOBILE
   * =========================================================
   */
  if (device === "mobile") {
    return (
      <div
        className={cn(
          "mx-auto aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] border-[3px] border-border bg-surface shadow-sm",
          "p-2",
          "sm:p-2.5",
          "lg:p-3",
          compact && "p-1.5 sm:p-2 lg:p-2.5",
          className,
        )}
        role="img"
        aria-label="Mobile loading skeleton"
      >
        <div className="flex h-full min-h-0 flex-col">
          {/* Device bar */}
          <div
            className={cn(
              "flex shrink-0 justify-center",
              "mb-1.5",
              "sm:mb-2",
              "lg:mb-2.5",
            )}
          >
            <Skeleton
              className={cn(
                "rounded-full",
                "h-1 w-8",
                "sm:h-1.5 sm:w-10",
                "lg:w-12",
              )}
            />
          </div>

          {/* App */}
          <div
            className={cn(
              "flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-muted/20",
              "gap-1.5 p-2",
              "sm:gap-2 sm:p-3",
              "lg:gap-2.5 lg:p-3.5",
            )}
          >
            {/* Profile */}
            <div
              className={cn(
                "flex min-w-0 shrink-0 items-center",
                "gap-1.5",
                "sm:gap-2",
                "lg:gap-2.5",
              )}
            >
              <Skeleton
                className={cn(
                  "shrink-0 rounded-full",
                  compact ? "h-6 w-6" : "h-7 w-7",
                  "sm:h-8 sm:w-8",
                  "lg:h-9 lg:w-9",
                )}
              />

              <div
                className={cn(
                  "min-w-0 flex-1",
                  "space-y-1",
                  "sm:space-y-1.5",
                  "lg:space-y-1.5",
                )}
              >
                <Skeleton className={cn("h-2 w-3/4", "sm:h-2.5", "lg:h-2.5")} />

                <Skeleton className={cn("h-1.5 w-1/2", "sm:h-2", "lg:h-2")} />
              </div>
            </div>

            {/* Description */}
            <Skeleton
              className={cn("w-full shrink-0", "h-2", "sm:h-2.5", "lg:h-3")}
            />

            <Skeleton
              className={cn("w-5/6 shrink-0", "h-2", "sm:h-2.5", "lg:h-3")}
            />

            {/* Stats */}
            <div
              className={cn(
                "grid shrink-0 grid-cols-2",
                "gap-1",
                "sm:gap-1.5",
                "lg:gap-2",
              )}
            >
              <Skeleton
                className={cn("rounded-xl", "h-9", "sm:h-11", "lg:h-13")}
              />

              <Skeleton
                className={cn("rounded-xl", "h-9", "sm:h-11", "lg:h-13")}
              />
            </div>

            {/* Flexible content */}
            {!compact && (
              <div
                className={cn(
                  "min-h-0 flex-1 overflow-hidden",
                  "space-y-1.5",
                  "sm:space-y-2",
                  "lg:space-y-2",
                )}
              >
                <Skeleton
                  className={cn("h-8 w-full rounded-xl", "sm:h-9", "lg:h-10")}
                />

                <Skeleton
                  className={cn("h-8 w-4/5 rounded-xl", "sm:h-9", "lg:h-10")}
                />
              </div>
            )}

            {/* Action */}
            <Skeleton
              className={cn(
                "w-full shrink-0 rounded-xl",
                compact ? "h-6" : "h-7",
                "sm:h-8",
                "lg:h-9",
              )}
            />
          </div>
        </div>
      </div>
    );
  }

  /**
   * =========================================================
   * TABLET
   * =========================================================
   */
  if (device === "tablet") {
    return (
      <div
        className={cn(
          "mx-auto aspect-[4/3] w-full overflow-hidden rounded-2xl border-[3px] border-border bg-surface shadow-sm",
          "p-2.5",
          "sm:p-3",
          "lg:p-3.5",
          compact && "p-2 sm:p-2.5 lg:p-3",
          className,
        )}
        role="img"
        aria-label="Tablet loading skeleton"
      >
        <div className="flex h-full min-h-0 flex-col">
          {/* Header */}
          <div
            className={cn(
              "flex min-w-0 shrink-0 items-center",
              "mb-2 gap-1.5",
              "sm:mb-2.5 sm:gap-2",
              "lg:mb-3 lg:gap-2.5",
            )}
          >
            <Skeleton
              className={cn(
                "shrink-0 rounded-lg",
                compact ? "h-5 w-5" : "h-6 w-6",
                "sm:h-6 sm:w-6",
                "lg:h-7 lg:w-7",
              )}
            />

            <Skeleton
              className={cn("min-w-0 flex-1", "h-2.5", "sm:h-3", "lg:h-3.5")}
            />

            {!compact && (
              <Skeleton
                className={cn(
                  "shrink-0 rounded-lg",
                  "h-6 w-12",
                  "sm:h-7 sm:w-14",
                  "lg:h-8 lg:w-16",
                )}
              />
            )}

            <Skeleton
              className={cn(
                "shrink-0 rounded-lg",
                compact ? "h-5 w-5" : "h-6 w-6",
                "sm:h-6 sm:w-6",
                "lg:h-7 lg:w-7",
              )}
            />
          </div>

          {/* Body */}
          <div
            className={cn(
              "grid min-h-0 flex-1 overflow-hidden",
              "grid-cols-[1fr_4fr]",
              "gap-1",
              "sm:gap-1.5",
              "lg:gap-2",
            )}
          >
            {/* Sidebar */}
            <div
              className={cn(
                "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-muted/20",
                "gap-1 p-1",
                "sm:gap-1.5 sm:p-1.5",
                "lg:gap-2 lg:p-2",
              )}
            >
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className={cn(
                    "w-full shrink-0 rounded-md",
                    "h-5",
                    "sm:h-6",
                    "lg:h-7",
                  )}
                />
              ))}
            </div>

            {/* Main */}
            <div
              className={cn(
                "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-muted/20",
                "gap-1.5 p-1.5",
                "sm:gap-2 sm:p-2",
                "lg:gap-2.5 lg:p-2.5",
              )}
            >
              {/* Main content */}
              <Skeleton
                className={cn(
                  "min-h-0 w-full flex-1 rounded-lg",
                  "lg:rounded-xl",
                )}
              />

              {/* Title */}
              <Skeleton
                className={cn("w-3/4 shrink-0", "h-2.5", "sm:h-3", "lg:h-3.5")}
              />

              {/* Description */}
              <Skeleton
                className={cn("w-full shrink-0", "h-2", "sm:h-2.5", "lg:h-3")}
              />

              <Skeleton
                className={cn("w-4/5 shrink-0", "h-2", "sm:h-2.5", "lg:h-3")}
              />

              {/* Actions */}
              <div
                className={cn(
                  "flex shrink-0",
                  "gap-1",
                  "sm:gap-1.5",
                  "lg:gap-2",
                )}
              >
                <Skeleton
                  className={cn(
                    "rounded-lg",
                    compact ? "h-6 w-10" : "h-7 w-12",
                    "sm:h-7 sm:w-14",
                    "lg:h-8 lg:w-16",
                  )}
                />

                <Skeleton
                  className={cn(
                    "rounded-lg",
                    compact ? "h-6 w-10" : "h-7 w-12",
                    "sm:h-7 sm:w-14",
                    "lg:h-8 lg:w-16",
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /**
   * =========================================================
   * DESKTOP
   * =========================================================
   */
  return (
    <div
      className={cn(
        "mx-auto aspect-[16/10] w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-sm",
        "p-2",
        "sm:p-2.5",
        "lg:p-4",
        compact && "p-1.5 sm:p-2 lg:p-3",
        className,
      )}
      role="img"
      aria-label="Desktop loading skeleton"
    >
      <div className="flex h-full min-h-0 flex-col">
        {/* Header */}
        <div
          className={cn(
            "flex min-w-0 shrink-0 items-center border-b border-border",
            compact ? "gap-1 pb-1 mb-1" : "gap-1.5 pb-1.5 mb-1.5",
            "sm:gap-2 sm:pb-2 sm:mb-2",
            "lg:gap-2.5 lg:pb-2.5 lg:mb-2.5",
          )}
        >
          <Skeleton
            className={cn(
              "shrink-0 rounded-full",
              compact ? "h-1.5 w-1.5" : "h-2 w-2",
              "sm:h-2.5 sm:w-2.5",
              "lg:h-3 lg:w-3",
            )}
          />

          <Skeleton
            className={cn(
              "shrink-0 rounded-full",
              compact ? "h-1.5 w-1.5" : "h-2 w-2",
              "sm:h-2.5 sm:w-2.5",
              "lg:h-3 lg:w-3",
            )}
          />

          <Skeleton
            className={cn(
              "shrink-0 rounded-full",
              compact ? "h-1.5 w-1.5" : "h-2 w-2",
              "sm:h-2.5 sm:w-2.5",
              "lg:h-3 lg:w-3",
            )}
          />

          <Skeleton
            className={cn(
              "min-w-0",
              compact ? "ml-0.5 h-2 w-10" : "ml-1 h-2.5 w-12",
              "sm:ml-1.5 sm:h-3 sm:w-20",
              "lg:ml-2 lg:h-3.5 lg:w-28",
            )}
          />

          <Skeleton
            className={cn(
              "ml-auto shrink-0 rounded-md",
              compact ? "h-4 w-8" : "h-5 w-12",
              "sm:h-6 sm:w-16",
              "lg:h-7 lg:w-20",
            )}
          />
        </div>

        {/* Body
            Always:
            Sidebar | Main | Right
        */}
        <div
          className={cn(
            "grid min-h-0 flex-1 overflow-hidden",

            // Mobile
            "grid-cols-[1fr_3fr_1fr] gap-1",

            // Tablet
            "sm:grid-cols-[1fr_4fr_1fr] sm:gap-1.5",

            // Desktop
            "lg:grid-cols-[1.1fr_5fr_1.3fr] lg:gap-2.5",
          )}
        >
          {/* Sidebar */}
          <div
            className={cn(
              "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-muted/20",
              compact ? "gap-0.5 p-0.5" : "gap-1 p-1",
              "sm:gap-1.5 sm:p-1.5",
              "lg:gap-2 lg:p-2",
            )}
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton
                key={index}
                className={cn(
                  "w-full shrink-0 rounded-md",
                  compact ? "h-3.5" : "h-4",
                  "sm:h-5",
                  "lg:h-6",
                )}
              />
            ))}
          </div>

          {/* Main */}
          <div
            className={cn(
              "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-muted/20",
              compact ? "gap-0.5 p-0.5" : "gap-1 p-1",
              "sm:gap-1.5 sm:p-1.5",
              "lg:gap-2.5 lg:p-2.5",
            )}
          >
            {/* Main header */}
            <div className="flex min-w-0 shrink-0 items-center justify-between gap-1">
              <Skeleton
                className={cn(
                  "min-w-0 max-w-[55%] shrink",
                  compact ? "h-2 w-1/3" : "h-2.5 w-1/3",
                  "sm:h-3",
                  "lg:h-3.5",
                )}
              />

              <Skeleton
                className={cn(
                  "shrink-0 rounded-md",
                  compact ? "h-4 w-8" : "h-5 w-9",
                  "sm:h-6 sm:w-12",
                  "lg:h-7 lg:w-16",
                )}
              />
            </div>

            {/* Stats */}
            <div
              className={cn(
                "grid min-w-0 shrink-0 grid-cols-3",
                compact ? "gap-0.5" : "gap-1",
                "sm:gap-1.5",
                "lg:gap-2",
              )}
            >
              <Skeleton
                className={cn(
                  "min-w-0 rounded-md",
                  compact ? "h-5" : "h-7",
                  "sm:h-9",
                  "lg:h-12",
                )}
              />

              <Skeleton
                className={cn(
                  "min-w-0 rounded-md",
                  compact ? "h-5" : "h-7",
                  "sm:h-9",
                  "lg:h-12",
                )}
              />

              <Skeleton
                className={cn(
                  "min-w-0 rounded-md",
                  compact ? "h-5" : "h-7",
                  "sm:h-9",
                  "lg:h-12",
                )}
              />
            </div>

            {/* Main content */}
            <Skeleton
              className={cn(
                "min-h-0 w-full flex-1 rounded-md",
                "sm:rounded-lg",
                "lg:rounded-xl",
              )}
            />

            {/* Description */}
            <div
              className={cn(
                "min-w-0 shrink-0",
                compact ? "space-y-0.5" : "space-y-1",
                "sm:space-y-1.5",
                "lg:space-y-2",
              )}
            >
              <Skeleton
                className={cn(
                  "w-full",
                  compact ? "h-1" : "h-1.5",
                  "sm:h-2",
                  "lg:h-2.5",
                )}
              />

              <Skeleton
                className={cn(
                  "w-4/5",
                  compact ? "h-1" : "h-1.5",
                  "sm:h-2",
                  "lg:h-2.5",
                )}
              />
            </div>
          </div>

          {/* Right */}
          <div
            className={cn(
              "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-muted/20",
              compact ? "gap-0.5 p-0.5" : "gap-1 p-1",
              "sm:gap-1.5 sm:p-1.5",
              "lg:gap-2 lg:p-2",
            )}
          >
            <Skeleton
              className={cn(
                "w-2/3 shrink-0",
                compact ? "h-1.5" : "h-2",
                "sm:h-2.5",
                "lg:h-3",
              )}
            />

            <Skeleton className="min-h-0 w-full flex-1 rounded-md" />

            <Skeleton
              className={cn(
                "w-full shrink-0",
                compact ? "h-1" : "h-1.5",
                "sm:h-2",
                "lg:h-2.5",
              )}
            />

            <Skeleton
              className={cn(
                "w-4/5 shrink-0",
                compact ? "h-1" : "h-1.5",
                "sm:h-2",
                "lg:h-2.5",
              )}
            />

            <Skeleton
              className={cn(
                "w-full shrink-0 rounded-md",
                compact ? "h-5" : "h-6",
                "sm:h-7",
                "lg:h-8",
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
