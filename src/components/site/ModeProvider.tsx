import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type PortfolioMode = "recruiter" | "full";

type ModeContextValue = {
  mode: PortfolioMode;
  isRecruiter: boolean;
  setMode: (m: PortfolioMode) => void;
  toggleMode: () => void;
};

const ModeContext = createContext<ModeContextValue | null>(null);
const STORAGE_KEY = "gani-portfolio-mode";

function resolveInitialMode(): PortfolioMode {
  if (typeof window === "undefined") return "recruiter";
  const params = new URLSearchParams(window.location.search);
  const queryMode = params.get("mode");
  if (queryMode === "recruiter" || queryMode === "full") {
    return queryMode;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "recruiter" || stored === "full") {
    return stored;
  }
  return "recruiter";
}

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<PortfolioMode>(resolveInitialMode);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // ignore storage errors in restricted contexts
    }
  }, [mode]);

  const setMode = (next: PortfolioMode) => {
    setModeState(next);
  };

  const toggleMode = () => {
    setModeState((prev) => (prev === "recruiter" ? "full" : "recruiter"));
  };

  return (
    <ModeContext.Provider
      value={{
        mode,
        isRecruiter: mode === "recruiter",
        setMode,
        toggleMode,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function usePortfolioMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("usePortfolioMode must be used within ModeProvider");
  return ctx;
}
