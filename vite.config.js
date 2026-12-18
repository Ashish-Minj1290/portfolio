import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Keep the initial payload small so first paint stays under ~1s:
// - React / Router / Framer Motion are split into their own long-cached chunks
// - every page is React.lazy'd (see src/App.jsx), so a route only ships its own JS
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "motion-vendor": ["framer-motion"],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
