"use client";

import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

const controlBase =
  "w-full rounded-control border bg-white text-grafito text-sm placeholder:text-grafito-tenue transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-grafito/25 focus:border-grafito/40 disabled:opacity-50 disabled:bg-lavanda-palida/60";

const controlError =
  "border-[#D08A8E] focus:ring-[#D08A8E]/25 focus:border-[#D08A8E]";

const controlNormal = "border-gris-perla hover:border-grafito-tenue";

interface CampoProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function Campo({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
}: CampoProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-grafito">
        {label}
        {required && <span className="text-[#A63D42]"> *</span>}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-[#A63D42]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-grafito-tenue">{hint}</p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { error?: boolean }
>(function Input({ className, error, ...rest }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        controlBase,
        "h-11 px-3.5",
        error ? controlError : controlNormal,
        className,
      )}
      {...rest}
    />
  );
});

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean }
>(function Textarea({ className, error, ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        controlBase,
        "min-h-[96px] px-3.5 py-2.5 resize-y",
        error ? controlError : controlNormal,
        className,
      )}
      {...rest}
    />
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean }
>(function Select({ className, error, children, ...rest }, ref) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          controlBase,
          "h-11 px-3.5 appearance-none pr-9",
          error ? controlError : controlNormal,
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-grafito-suave"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
});
