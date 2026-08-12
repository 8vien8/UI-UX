"use client";

import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputState = "default" | "error" | "success" | "warning";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  state?: InputState;
  errorMessage?: string;
  warningMessage?: string;
  successMessage?: string;
}

const stateStyles: Record<InputState, string> = {
  default: "border-border focus:border-accent",
  error: "border-error focus:border-error",
  success: "border-success focus:border-success",
  warning: "border-warning focus:border-warning",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      hint,
      state = "default",
      errorMessage,
      warningMessage,
      successMessage,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;

    const feedbackMessage =
      state === "error"
        ? errorMessage
        : state === "warning"
          ? warningMessage
          : state === "success"
            ? successMessage ?? hint
            : hint;

    const feedbackClass =
      state === "error"
        ? "text-error"
        : state === "warning"
          ? "text-warning"
          : state === "success"
            ? "text-success"
            : "text-muted-foreground";

    return (
      <div className="space-y-2">
        {label ? (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-foreground"
          >
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={state === "error" ? true : undefined}
          aria-describedby={feedbackMessage ? hintId : undefined}
          className={cn(
            "h-11 w-full rounded-xl border bg-surface px-4 text-sm text-foreground",
            "placeholder:text-muted-foreground transition-colors duration-200",
            "focus:outline-none focus:ring-2 focus:ring-accent/20",
            stateStyles[state],
            className
          )}
          {...props}
        />
        {feedbackMessage ? (
          <p id={hintId} className={cn("text-sm", feedbackClass)}>
            {feedbackMessage}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
