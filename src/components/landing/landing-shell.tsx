"use client";

import { Moon, Sun } from "lucide-react";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/utils";

export type LandingTheme = "dark" | "light";

const STORAGE_KEY = "wisho-landing-theme";

function readStoredTheme(): LandingTheme {
  try {
    return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

/**
 * Renders as text/javascript on the server and text/plain on the client, so it runs
 * once while the HTML is parsed and React doesn't warn about script tags.
 */
function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// Applies the saved theme to the wrapper before the first paint (no flash)
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.currentScript.parentElement.setAttribute("data-theme",t)}catch(e){}})()`;

const ThemeContext = createContext<{
  theme: LandingTheme;
  setTheme: (theme: LandingTheme, origin?: { x: number; y: number }) => void;
} | null>(null);

/**
 * Wrapper for the landing page: owns the dark/light theme (dark by default,
 * remembered in localStorage) and scopes the landing design tokens.
 */
export function LandingShell({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const [theme, setThemeState] = useState<LandingTheme>(() =>
    typeof window === "undefined" ? "dark" : readStoredTheme(),
  );

  const setTheme = useCallback(
    (next: LandingTheme, origin?: { x: number; y: number }) => {
      const apply = () => {
        flushSync(() => setThemeState(next));
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Private mode: the choice just won't be remembered
        }
      };

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduceMotion || document.hidden) {
        apply();
        return;
      }

      // The new theme grows as a circle out of the toggle button
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? 0;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      const transition = document.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 750,
              easing: "cubic-bezier(0.65, 0, 0.35, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        // Skipped transition (e.g. the tab was hidden): the theme still changed
        .catch(() => {});
    },
    [],
  );

  return (
    <div
      className={cn(
        "landing relative min-h-screen font-land-sans antialiased",
        className,
      )}
      data-theme={theme}
      suppressHydrationWarning
    >
      <InlineScript html={THEME_SCRIPT} />
      <ThemeContext.Provider value={{ theme, setTheme }}>
        {children}
      </ThemeContext.Provider>
    </div>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("ThemeToggle must be used inside LandingShell");
  const { theme, setTheme } = context;

  return (
    <button
      type="button"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setTheme(theme === "dark" ? "light" : "dark", {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }}
      // The label can differ from the server render until hydration; the icons are CSS-driven
      aria-label="Switch between light and dark theme"
      className={cn(
        "grid size-10 place-items-center rounded-full border border-land-border text-land-text transition-colors hover:border-land-lime hover:text-land-accent",
        className,
      )}
    >
      <Sun className="l-icon-light size-4" />
      <Moon className="l-icon-dark size-4" />
    </button>
  );
}
