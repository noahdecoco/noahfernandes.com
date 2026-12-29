import { StrictMode, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";

// the live site already has each page's text in its HTML (see scripts/prerender.mjs),
// so React takes that over. while developing, #root is empty and React fills it.
export function mount(page: ReactNode) {
  const root = document.getElementById("root");
  if (!root) throw new Error("Root element not found: check the page's HTML for #root.");
  const app = <StrictMode>{page}</StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
