import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Browsers with native light-dark(), so the build keeps it as written.
  build: { cssTarget: ["chrome123", "safari17.5", "firefox120"] },
});
