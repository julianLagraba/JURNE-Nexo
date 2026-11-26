"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap select-none";

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

const variants: Record<Variant, string> = {
  primary: "bg-grafito text-white hover:bg-[#353a40] shadow-sm",
  secondary: "bg-lavanda-palida text-grafito hover:bg-lavanda-pastel/70",
  outline: "bg-white text-grafito border border-gris-perla hover:bg-lavanda-palida/50",
  ghost: "text-grafito hover:bg-lavanda-palida",
  danger: "bg-[#F9ECEC] text-[#A63D42] hover:bg-[#F3DCDC]",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
