// Input — 0px radius, 48px tall, hairline border, focus thickens border to white
// Matches the BMW M form spec exactly

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label htmlFor={inputId} className="label-uppercase text-[var(--color-body-strong)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            "h-12 w-full bg-transparent px-4 text-[15px] font-light text-white",
            "border border-[var(--color-hairline)]",
            "transition-colors duration-200",
            "focus:border-white focus:outline-none",
            "placeholder:text-[var(--color-muted)]",
            error && "border-[var(--color-m-red)]",
            className
          )}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-[12px] font-light text-[var(--color-m-red)]">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label htmlFor={inputId} className="label-uppercase text-[var(--color-body-strong)]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            "min-h-[120px] w-full bg-transparent p-4 text-[15px] font-light text-white",
            "border border-[var(--color-hairline)] resize-none",
            "transition-colors duration-200",
            "focus:border-white focus:outline-none",
            "placeholder:text-[var(--color-muted)]",
            error && "border-[var(--color-m-red)]",
            className
          )}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-[12px] font-light text-[var(--color-m-red)]">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
