// Button — outline-first, sharp corners, label-uppercase by default
// Variants follow the BMW M brief: never filled with M-tricolor, always restraint

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "label-uppercase inline-flex items-center justify-center gap-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        primary:
          "bg-white text-black hover:bg-[var(--color-body-strong)]",
        outline:
          "border border-[var(--color-on-dark)] text-white hover:bg-white hover:text-black",
        ghost: "text-white hover:text-[var(--color-body-strong)]",
        hairline:
          "border border-[var(--color-hairline)] text-white hover:border-white",
      },
      size: {
        sm: "h-10 px-4 text-[11px]",
        md: "h-12 px-6 text-[12px]",
        lg: "h-14 px-8 text-[13px]",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size }), "relative overflow-hidden", className)}
        {...props}
      >
        <span className={cn("flex items-center gap-2", loading && "opacity-60")}>{children}</span>
        {loading && (
          <span
            className="absolute bottom-0 left-0 h-[2px] w-full animate-[loading-bar_1.2s_ease-in-out_infinite]"
            style={{ background: "var(--color-m-blue-light)" }}
          />
        )}
        <style>{`@keyframes loading-bar { 0% { transform: translateX(-100%); } 50% { transform: translateX(0%); } 100% { transform: translateX(100%); } }`}</style>
      </button>
    );
  }
);

Button.displayName = "Button";
