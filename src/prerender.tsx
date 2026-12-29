import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import HomePage from "./pages/home/HomePage";
import JourneysPage from "./pages/journeys/JourneysPage";
import LiveMusicPage from "./pages/live-music/LiveMusicPage";

// only used during the build, by scripts/prerender.mjs
const render = (Page: () => React.ReactNode) =>
  renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  );

export const pages: Record<string, () => string> = {
  "index.html": () => render(HomePage),
  "journeys/index.html": () => render(JourneysPage),
  "live-music/index.html": () => render(LiveMusicPage),
};
