"use client";

import { NumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import { MAX_KG, MIN_KG, stepKg } from "@/lib/cart";
import { cn } from "@/lib/utils";

const stepButton =
  "flex aspect-square h-full shrink-0 items-center justify-center bg-outline/[0.07] text-heading transition-colors hover:bg-outline/[0.13] active:bg-accent/20 disabled:cursor-not-allowed disabled:opacity-35";

/** Whole-kilogram stepper. The buttons move in steps; any whole number can be typed. */
export function KgField({
  value,
  onChange,
  onCommit,
  id,
  label,
  placeholder,
  invalid,
  describedBy,
  size = "md",
  className,
}: {
  value: number | null;
  onChange: (value: number | null) => void;
  /** Runs when typing ends, with whatever the field settled on. */
  onCommit?: (value: number | null) => void;
  id?: string;
  /** Names the input when there is no visible <label> pointing at `id`. */
  label?: string;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <NumberField.Root
      id={id}
      value={value}
      onValueChange={(next, { reason }) =>
        // From an empty field, "+" would land on 1 and then climb 11, 21, 31.
        onChange(value === null && reason === "increment-press" ? stepKg(0) : next)
      }
      onValueCommitted={(next) => onCommit?.(next)}
      min={MIN_KG}
      max={MAX_KG}
      /* Let callers reject a typed 0 instead of it quietly turning into 1. */
      allowOutOfRange
      step={stepKg(value ?? 0)}
      locale="en-IN"
      format={{ maximumFractionDigits: 0 }}
      className={className}
    >
      <NumberField.Group
        className={cn(
          "flex items-center overflow-hidden rounded-xl border bg-card transition-colors focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/10",
          size === "lg" ? "h-11 sm:h-14" : "h-11",
          invalid ? "border-accent" : "border-outline/15",
        )}
      >
        <NumberField.Decrement aria-label="Less" className={stepButton}>
          <Minus className="size-4.5" strokeWidth={2.25} aria-hidden />
        </NumberField.Decrement>
        <div className="flex h-full min-w-0 flex-1 items-center justify-center gap-1 border-x border-outline/10 px-1.5">
          <NumberField.Input
            aria-label={label}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            placeholder={placeholder}
            /* Typing replaces the amount rather than adding digits to it. Next
               frame, because Base UI places the caret itself on first focus. */
            onFocus={(event) => {
              const input = event.currentTarget;
              requestAnimationFrame(() => input.select());
            }}
            /* 16px or more, so iOS does not zoom the page on focus. Six digits and
               up step down a size, or the narrow cart row would clip them. */
            className={cn(
              "h-full w-full min-w-0 bg-transparent text-center tabular-nums text-heading placeholder:text-ink-muted/60 focus:outline-none",
              size === "lg"
                ? "text-[17px] sm:text-xl"
                : (value ?? 0) >= 100_000
                  ? "text-[13.5px]"
                  : "text-[16px]",
            )}
          />
          <span aria-hidden className="shrink-0 text-[13px] text-ink-muted">
            kg
          </span>
        </div>
        <NumberField.Increment aria-label="More" className={stepButton}>
          <Plus className="size-4.5" strokeWidth={2.25} aria-hidden />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}
