"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

/* The theme lives on <html class="dark">. Read it straight from the DOM and re-render when the class changes. */
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getIsDark = () => document.documentElement.classList.contains("dark");
const getServerIsDark = () => false;

const subscribeNoop = () => () => {};
const getIsMounted = () => true;
const getServerIsMounted = () => false;

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeToTheme, getIsDark, getServerIsDark);
  const mounted = useSyncExternalStore(subscribeNoop, getIsMounted, getServerIsMounted);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage can be blocked; the toggle still works for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/70 text-muted-foreground backdrop-blur transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {/* Icon appears after hydration so server and client markup match */}
      {mounted ? (dark ? <Sun className="size-4" /> : <Moon className="size-4" />) : <span className="size-4" />}
    </button>
  );
}
