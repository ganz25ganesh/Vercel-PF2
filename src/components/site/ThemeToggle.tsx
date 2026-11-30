import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

/** Simple light/dark theme toggle. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 backdrop-blur hover:bg-secondary transition-colors",
        className,
      )}
    >
      <Sun className="h-4 w-4 hidden [.light_&]:block" aria-hidden />
      <Moon className="h-4 w-4 [.light_&]:hidden" aria-hidden />
    </button>
  );
}
