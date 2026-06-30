import { cn } from "@/utils/cn";

export type BadgeVariant =
  | "neutral"
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-surface-muted text-muted-strong",
  brand: "bg-brand-soft text-brand",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
};

export const Badge = ({
  children,
  variant = "neutral",
  className,
}: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-card px-2.5 py-1 text-xs font-semibold",
      variantClasses[variant],
      className,
    )}
  >
    {children}
  </span>
);
