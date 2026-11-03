import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// In development, requests to /api go to the backend.
// Change it with BACKEND_URL if your backend runs on another port.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: process.env.BACKEND_URL || "http://localhost:5050",
      },
    },
  },
});
