import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite is the development server. It turns React code into something the browser can run.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
  },
});