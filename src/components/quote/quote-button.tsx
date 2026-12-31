"use client";

import { useQuote } from "./quote-provider";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

/**
 * The "Request Quote" trigger. It belongs to the header only (and its mobile
 * menu); everywhere else the way in is the cart.
 */
export function QuoteButton({
  variant = "primary",
  size = "md",
  className,
  interactive = false,
  children = "Request Quote",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Renders the MagicUI hover-dot treatment instead of the plain Button. */
  interactive?: boolean;
  children?: React.ReactNode;
}) {
  const { open } = useQuote();

  if (interactive) {
    return (
      <InteractiveHoverButton
        type="button"
        variant={variant as "glass" | "primary"}
        size={size}
        className={className}
        onClick={open}
      >
        {children}
      </InteractiveHoverButton>
    );
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={open}
    >
      {children}
    </Button>
  );
}
