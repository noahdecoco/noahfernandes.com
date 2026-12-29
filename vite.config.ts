import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// one HTML file per page: /, /journeys/ and /live-music/
export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        rollupOptions: {
            input: {
                main: "index.html",
                journeys: "journeys/index.html",
                liveMusic: "live-music/index.html",
            },
        },
    },
});
