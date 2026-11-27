import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = dirname(fileURLToPath(import.meta.url));

/**
 * Makes page refreshes work on hosts that can't rewrite unknown URLs to
 * index.html (e.g. Cloudways, where nginx serves the files directly and
 * returns its own 404 for /operations).
 *
 * After each build it copies dist/index.html into a folder per route
 * (dist/operations/index.html, dist/operations/ruia-mine-h1-2026/index.html,
 * …), so every page URL maps to a real file. The router then renders the
 * right page from the URL as usual. Routes are read from src/App.tsx, so new
 * pages are picked up automatically; "/" and the "*" catch-all are skipped.
 */
function routeIndexFallbacks(): Plugin {
  let outDir = "dist";
  return {
    name: "route-index-fallbacks",
    apply: "build",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    closeBundle() {
      const app = readFileSync(join(projectRoot, "src/App.tsx"), "utf8");
      const routes = [...app.matchAll(/path="(\/[^"]+)"/g)]
        .map((match) => match[1])
        .filter((route) => !route.includes("*") && !route.includes(":"));
      const shell = join(outDir, "index.html");
      for (const route of routes) {
        const dir = join(outDir, route);
        mkdirSync(dir, { recursive: true });
        copyFileSync(shell, join(dir, "index.html"));
      }
      this.info?.(`route fallbacks: wrote index.html for ${routes.length} routes`);
    },
  };
}

export default defineConfig({
  plugins: [react(), routeIndexFallbacks()],
});
