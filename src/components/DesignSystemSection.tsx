"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FeedbackMessage } from "@/components/ui/FeedbackMessage";
import { Input } from "@/components/ui/Input";
import { DeviceSkeletonShowcase } from "@/components/DeviceSkeletonShowcase";

const COLORS = [
  { name: "Background", token: "--background", className: "bg-background" },
  { name: "Foreground", token: "--foreground", className: "bg-foreground" },
  { name: "Accent", token: "--accent", className: "bg-accent" },
  { name: "Muted", token: "--muted", className: "bg-muted" },
  { name: "Success", token: "--success", className: "bg-success" },
  {
    name: "Success muted",
    token: "--success-muted",
    className: "bg-success-muted",
  },
  { name: "Error", token: "--error", className: "bg-error" },
  { name: "Error muted", token: "--error-muted", className: "bg-error-muted" },
  { name: "Warning", token: "--warning", className: "bg-warning" },
  {
    name: "Warning muted",
    token: "--warning-muted",
    className: "bg-warning-muted",
  },
  { name: "Info", token: "--info", className: "bg-info" },
  { name: "Info muted", token: "--info-muted", className: "bg-info-muted" },
];

const SEMANTIC_TOKENS = [
  {
    name: "Error message",
    figma: "text/errorMessage",
    css: "--error",
    sample: "Please enter a valid email.",
  },
  {
    name: "Warning message",
    figma: "text/warningMessage",
    css: "--warning",
    sample: "This username is almost taken.",
  },
  {
    name: "Success message",
    figma: "text/successMessage",
    css: "--success",
    sample: "Profile updated successfully.",
  },
  {
    name: "Info message",
    figma: "text/infoMessage",
    css: "--info",
    sample: "Changes sync across devices.",
  },
  {
    name: "Error muted surface",
    figma: "color/feedback/error-muted",
    css: "--error-muted",
    sample: "Inline alert background",
  },
  {
    name: "Warning muted surface",
    figma: "color/feedback/warning-muted",
    css: "--warning-muted",
    sample: "Inline alert background",
  },
];

const TYPOGRAPHY = [
  {
    label: "Display",
    sample: "Design with intent",
    className: "text-3xl font-semibold tracking-tight sm:text-4xl",
  },
  {
    label: "Heading",
    sample: "Component states matter",
    className: "text-2xl font-semibold",
  },
  {
    label: "Body",
    sample: "Tokens bridge design and code.",
    className: "text-base",
  },
  {
    label: "Caption",
    sample: "Micro-interaction · 200ms ease",
    className: "text-xs uppercase tracking-widest text-muted-foreground",
  },
];

const SPACING = [
  { label: "xs", value: "4px", width: "w-1" },
  { label: "sm", value: "8px", width: "w-2" },
  { label: "md", value: "16px", width: "w-4" },
  { label: "lg", value: "24px", width: "w-6" },
  { label: "xl", value: "32px", width: "w-8" },
  { label: "2xl", value: "48px", width: "w-12" },
];

export function DesignSystemSection() {
  const [inputValue, setInputValue] = useState("");
  const [inputState, setInputState] = useState<
    "default" | "error" | "success" | "warning"
  >("default");
  const [cardInteractive, setCardInteractive] = useState(true);

  const validateInput = () => {
    const value = inputValue.trim();
    if (!value) {
      setInputState("error");
      return;
    }
    if (value.includes("@") && !value.endsWith(".com")) {
      setInputState("warning");
      return;
    }
    setInputState("success");
  };

  return (
    <section id="system" className="section-padding scroll-mt-16 bg-muted/30">
      <div className="section-container">
        <p className="section-label">Design System</p>
        <h2 className="section-title">Tokens & interactive playground</h2>
        <p className="section-description">
          A living slice of my design system thinking — semantic tokens,
          typographic rhythm, and components you can actually interact with.
        </p>

        <div className="mt-12 grid min-w-0 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="min-w-0 space-y-8"
          >
            <TokenPanel title="Color palette">
              <div className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
                {COLORS.map((color) => (
                  <div
                    key={color.name}
                    className="min-w-0 rounded-xl border border-border bg-surface p-2.5 sm:p-3"
                  >
                    <div
                      className={`h-9 rounded-lg border border-border sm:h-10 ${color.className}`}
                    />
                    <p className="mt-2 truncate text-sm font-medium">
                      {color.name}
                    </p>
                    <code className="block truncate text-[10px] text-muted-foreground sm:text-xs">
                      {color.token}
                    </code>
                  </div>
                ))}
              </div>
            </TokenPanel>

            <TokenPanel title="Semantic feedback tokens">
              <div className="space-y-3">
                {SEMANTIC_TOKENS.map((token) => (
                  <div
                    key={token.name}
                    className="min-w-0 rounded-xl border border-border bg-surface px-3 py-3 sm:px-4"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <p className="text-sm font-medium">{token.name}</p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <code className="break-all">{token.figma}</code>
                        <span className="shrink-0">→</span>
                        <code className="break-all">{token.css}</code>
                      </div>
                    </div>
                    <p
                      className="mt-2 break-words text-sm"
                      style={{ color: `var(${token.css})` }}
                    >
                      {token.sample}
                    </p>
                  </div>
                ))}
              </div>
            </TokenPanel>

            <TokenPanel title="Typography scale">
              <div className="space-y-4">
                {TYPOGRAPHY.map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 rounded-xl border border-border bg-surface p-4"
                  >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {item.label}
                    </p>
                    <p className={`break-words ${item.className}`}>
                      {item.sample}
                    </p>
                  </div>
                ))}
              </div>
            </TokenPanel>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="min-w-0 space-y-6"
          >
            <TokenPanel title="Button variants">
              <div className="flex flex-wrap gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button loading>Loading</Button>
                <Button success>Success</Button>
              </div>
            </TokenPanel>

            <TokenPanel title="Input validation states">
              <div className="space-y-4">
                <Input
                  label="Email"
                  placeholder="you@example.com"
                  value={inputValue}
                  onChange={(event) => {
                    setInputValue(event.target.value);
                    setInputState("default");
                  }}
                  state={inputState}
                  errorMessage="Please enter a valid email."
                  warningMessage="Use a .com domain for this demo."
                  successMessage="Looks good — ready to submit."
                  hint="Try empty, partial email, or full email."
                />
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInputValue("");
                      setInputState("error");
                    }}
                  >
                    Error
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInputValue("you@example.org");
                      setInputState("warning");
                    }}
                  >
                    Warning
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInputValue("you@example.com");
                      setInputState("success");
                    }}
                  >
                    Success
                  </Button>
                  <Button size="sm" onClick={validateInput}>
                    Validate
                  </Button>
                </div>
              </div>
            </TokenPanel>

            <TokenPanel title="Feedback message variants">
              <div className="space-y-3">
                <FeedbackMessage variant="error" title="errorMessage">
                  Message failed to send. Check your connection and retry.
                </FeedbackMessage>
                <FeedbackMessage variant="warning" title="warningMessage">
                  Draft autosave is delayed — edits may not sync instantly.
                </FeedbackMessage>
                <FeedbackMessage variant="success" title="successMessage">
                  Profile saved. Your preferences are live.
                </FeedbackMessage>
                <FeedbackMessage variant="info" title="infoMessage">
                  Skeleton layouts adapt across mobile, tablet, and desktop.
                </FeedbackMessage>
              </div>
            </TokenPanel>

            <TokenPanel title="Card component">
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setCardInteractive((value) => !value)}
                  className="text-sm text-accent hover:underline"
                >
                  Toggle interactive: {cardInteractive ? "On" : "Off"}
                </button>
                <Card interactive={cardInteractive}>
                  <p className="text-sm font-medium">Composable surface</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Cards should respond to context — hover for drill-down,
                    static for dense data displays.
                  </p>
                </Card>
              </div>
            </TokenPanel>

            <TokenPanel title="Spacing scale">
              <div className="space-y-3">
                {SPACING.map((space) => (
                  <div
                    key={space.label}
                    className="flex items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3"
                  >
                    <div
                      className={`h-4 rounded-sm bg-accent ${space.width}`}
                    />
                    <span className="text-sm font-medium">{space.label}</span>
                    <span className="text-sm text-muted-foreground">
                      {space.value}
                    </span>
                  </div>
                ))}
              </div>
            </TokenPanel>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-8"
        >
          <TokenPanel title="Skeleton loading — multi device">
            <DeviceSkeletonShowcase />
          </TokenPanel>
        </motion.div>
      </div>
    </section>
  );
}

function TokenPanel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface p-4 sm:p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
        {title}
      </h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
