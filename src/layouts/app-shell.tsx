import Link from "next/link";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { navigationItems, notifications, organization } from "@/data/mocks/mock-data";
import { cn } from "@/utils/cn";

export interface AppShellProps {
  activeHref: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export const AppShell = ({
  activeHref,
  eyebrow,
  title,
  description,
  children,
  actions,
}: AppShellProps) => (
  <div className="min-h-screen bg-surface-muted text-foreground">
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="hidden w-72 shrink-0 border-r border-border bg-surface px-5 py-6 lg:flex lg:flex-col">
        <Link className="mb-8 block" href="/">
          <span className="block text-sm font-semibold text-muted">Nexo IA</span>
          <span className="block text-xl font-bold text-foreground">
            {organization.name}
          </span>
        </Link>
        <nav aria-label="Navegación principal" className="flex flex-1 flex-col gap-1">
          {navigationItems.map((item) => (
            <Link
              className={cn(
                "rounded-card px-3 py-2.5 text-sm font-semibold",
                item.href !== activeHref && "text-muted-strong",
                item.href === activeHref &&
                  "bg-brand text-brand-foreground shadow-card",
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 rounded-card border border-border bg-surface-muted p-4">
          <p className="text-xs font-semibold uppercase text-muted">
            Centro de mando
          </p>
          <p className="mt-2 text-sm text-muted-strong">
            {notifications.filter((item) => item.status === "unread").length} alertas
            activas requieren revisión.
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-border bg-surface px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-brand">{eyebrow}</p>
                <h1 className="mt-2 text-3xl font-bold text-foreground">{title}</h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
                  {description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <ThemeToggle />
                {actions}
              </div>
            </div>
            <nav
              aria-label="Navegación móvil"
              className="flex gap-2 overflow-x-auto pb-1 lg:hidden"
            >
              {navigationItems.map((item) => (
                <Link
                  className={cn(
                    "shrink-0 rounded-card border border-border px-3 py-2 text-sm font-semibold",
                    item.href !== activeHref && "text-muted-strong",
                    item.href === activeHref &&
                      "border-brand bg-brand text-brand-foreground",
                  )}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  </div>
);
