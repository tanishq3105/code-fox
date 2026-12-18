import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "src/prisma/schema.prisma",
  migrations: {
    path: "src/lib/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
