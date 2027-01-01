import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const BASE = "/portfolio/";

/** GitHub Pages tự thêm dấu / cuối địa chỉ, khi chạy thử trên máy thì cần làm giống vậy. */
const redirectToBase = {
  name: "redirect-to-base",
  configureServer: (server) => {
    server.middlewares.use((request, response, next) => {
      if (request.url !== BASE.slice(0, -1)) return next();
      return response.writeHead(302, { Location: BASE }).end();
    });
  },
};

export default defineConfig(({ isSsrBuild }) => ({
  base: BASE,
  plugins: [react(), redirectToBase],
  server: { port: Number(process.env.PORT) || 3000 },
  build: { outDir: "build", copyPublicDir: !isSsrBuild },
  test: { environment: "jsdom", globals: true, setupFiles: "./src/setup-tests.js" },
}));
