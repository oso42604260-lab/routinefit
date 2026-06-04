import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import { vitePlugin as manusRuntimePlugin } from "vite-plugin-manus-runtime";

export default defineConfig({
  plugins: [react(), manusRuntimePlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
  define: {
    // 환경 변수를 클라이언트 코드에 주입
    "window.ROUTINEFIT_API_KEY": JSON.stringify(
      process.env.VITE_ROUTINEFIT_API_KEY || ""
    ),
  },
});
