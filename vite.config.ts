import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Client build (Cloudflare port, 2026-11-13): bundles src/client/main.tsx
// into ./dist, which wrangler serves as static assets. The Worker
// (src/worker.ts) is bundled separately by wrangler itself at deploy/dev
// time and is NOT part of this build.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    // Free-services site (2026-12-15): two plain pages — the public free
    // guide (index.html) and the staff page (admin.html). The older React
    // app in src/client is kept in the repo for reference but not built.
    rollupOptions: { input: { main: "index.html", admin: "admin.html" } },
  },
});
