import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o servidor de produção (`next start`) uma única vez para todos os testes.
    globalSetup: ["./tests/global-setup.js"],
  },
});
