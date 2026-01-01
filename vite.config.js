import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router"],
          utils: ["groq-sdk", "framer-motion", "lucide-react"],
          scanner: ["@zxing/browser", "@zxing/library", "html5-qrcode"],
        },
      },
    },
    chunkSizeWarningLimit: 1000, // Augmenter légèrement la limite de warning
  },
});
