"use client";

import { useEffect, useState } from "react";

import { cn } from "@/utils/cn";

type Theme = "light" | "dark";
type ThemeToggleTone = "default" | "hero";

export interface ThemeToggleProps {
  tone?: ThemeToggleTone;
}

const storageKey = "nexo-theme";

const getPreferredTheme = (): Theme => {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(storageKey);
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  window.localStorage.setItem(storageKey, theme);
};

export const ThemeToggle = ({ tone = "default" }: ThemeToggleProps) => {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const preferredTheme = getPreferredTheme();
    setTheme(preferredTheme);
    applyTheme(preferredTheme);
  }, []);

  const setSelectedTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  const isHero = tone === "hero";

  return (
    <div
      aria-label="Selector de tema"
      className={cn(
        "inline-flex rounded-card border p-1",
        isHero
          ? "border-on-media/30 bg-on-media/10"
          : "border-border bg-surface-muted",
      )}
      role="group"
    >
      {(["light", "dark"] as const).map((option) => {
        const selected = theme === option;
        return (
          <button
            aria-pressed={selected}
            className={cn(
              "min-h-8 rounded-card px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2",
              isHero && !selected && "text-on-media focus-visible:outline-on-media",
              isHero &&
                selected &&
                "bg-on-media text-on-media-inverse shadow-card focus-visible:outline-on-media",
              !isHero &&
                !selected &&
                "text-muted-strong focus-visible:outline-brand",
              !isHero &&
                selected &&
                "bg-surface text-foreground shadow-card focus-visible:outline-brand",
            )}
            key={option}
            onClick={() => setSelectedTheme(option)}
            type="button"
          >
            {option === "light" ? "Claro" : "Oscuro"}
          </button>
        );
      })}
    </div>
  );
};
