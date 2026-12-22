// Lovable's config wrapper provides the TanStack Start, React, Tailwind,
// TypeScript path aliases, and Nitro plugins. Keep using it rather than
// registering duplicate plugins manually.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  // GitHub Pages project sites are served from /<repository-name>/.
  // Local development and Lovable previews continue to use /.
  vite: {
    base: isGitHubPages ? "/aditya-jha-portfolio/" : "/",
  },

  // Nitro's GitHub Pages preset emits a static site into .output/public.
  ...(isGitHubPages ? { nitro: { preset: "github-pages" } } : {}),

  tanstackStart: {
    // Preserve Lovable's custom server entry for normal hosted builds.
    server: { entry: "server" },

    // The portfolio is a public, single-page site with no server-only routes.
    // Prerender it to HTML for static hosting.
    ...(isGitHubPages
      ? {
          prerender: {
            enabled: true,
            crawlLinks: true,
            failOnError: true,
          },
        }
      : {}),
  },
});
