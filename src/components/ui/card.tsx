import { cn } from "@/utils/cn";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: "article" | "section" | "div";
}

export const Card = ({ children, className, as: Tag = "section" }: CardProps) => (
  <Tag
    className={cn(
      "rounded-card border border-border bg-surface p-5 shadow-card",
      className,
    )}
  >
    {children}
  </Tag>
);
