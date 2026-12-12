import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/healthcare-data-analyst-portfolio/",
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        home: "home.html",
      },
    },
  },
});
