import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: "jsx",
    include: [
      "src/**/*.js",
      "src/**/*.jsx"
    ],
  },
  resolve: {
    extensions: [".js", ".jsx"],
  },
  server: {
    port: 5173,
    open: true,
    hmr: {
      overlay: false, // 👈 disables the red error overlay
    },
  },
});
