import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { ThemeProvider } from "./components/site/ThemeProvider";
import ProtectContent from "./components/site/ProtectContent";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <ThemeProvider>
      <ProtectContent />
      <App />
    </ThemeProvider>
  </HelmetProvider>,
);
