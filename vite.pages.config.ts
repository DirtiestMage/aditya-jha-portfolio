import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// This standalone Vite config builds the portfolio as a client-side static site.
// It deliberately bypasses the TanStack Start/Nitro server build, which GitHub Pages cannot run.
const base = process.env.GITHUB_ACTIONS === "true" ? "/aditya-jha-portfolio/" : "/";

export default defineConfig({
  base,
  plugins: [
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    react(),
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
