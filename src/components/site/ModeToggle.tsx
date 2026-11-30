import { Briefcase, Layers } from "lucide-react";
import { usePortfolioMode } from "./ModeProvider";
import { cn } from "@/lib/utils";

export function ModeToggle({ className }: { className?: string }) {
  const { mode, setMode } = usePortfolioMode();

  return (
    <div
      role="group"
      aria-label="Portfolio view mode"
      className={cn(
        "inline-flex items-center rounded-full border border-border/60 bg-secondary/40 p-0.5 backdrop-blur text-xs",
        className,
      )}
    >
      <button
        id="mode-toggle-recruiter"
        type="button"
        onClick={() => setMode("recruiter")}
        aria-pressed={mode === "recruiter"}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium transition-all",
          mode === "recruiter"
            ? "bg-gradient-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Briefcase className="h-3 w-3" aria-hidden />
        <span>Recruiter</span>
      </button>
      <button
        id="mode-toggle-full"
        type="button"
        onClick={() => setMode("full")}
        aria-pressed={mode === "full"}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium transition-all",
          mode === "full"
            ? "bg-gradient-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Layers className="h-3 w-3" aria-hidden />
        <span>Full Site</span>
      </button>
    </div>
  );
}
