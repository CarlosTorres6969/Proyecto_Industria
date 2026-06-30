import Link from "next/link";

import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "media" | "mediaSolid";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-brand-foreground shadow-card hover:bg-brand focus-visible:outline-brand",
  secondary:
    "border border-border bg-surface text-foreground hover:bg-surface-muted focus-visible:outline-brand",
  ghost: "text-muted-strong hover:bg-surface-muted focus-visible:outline-brand",
  media:
    "border border-on-media/45 bg-on-media/10 text-on-media focus-visible:outline-on-media",
  mediaSolid:
    "bg-on-media text-on-media-inverse shadow-card focus-visible:outline-on-media",
};

const baseClasses =
  "inline-flex min-h-10 items-center justify-center rounded-card px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

export const Button = ({
  children,
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) => (
  <button
    className={cn(baseClasses, variantClasses[variant], className)}
    type={type}
    {...props}
  >
    {children}
  </button>
);

export const ButtonLink = ({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) => (
  <Link
    className={cn(baseClasses, variantClasses[variant], className)}
    href={href}
  >
    {children}
  </Link>
);
