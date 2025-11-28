import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    // Use a safe default for dev to avoid config-time env resolution issues
    url: "file:./dev.db",
  },
});
