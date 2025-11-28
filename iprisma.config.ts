// prisma.config.ts (root du projet)
import "dotenv/config"; // Charge ton .env automatiquement
import { defineConfig, env } from "@prisma/config"; // Import du helper Prisma 7

export default defineConfig({
  // Path vers ton schema (par défaut ./prisma/schema.prisma)
  schema: "./prisma/schema.prisma",

  // Dossier des migrations (par défaut ./prisma/migrations)
  migrations: {
    path: "./prisma/migrations",
  },

  // La magie : ton URL de DB ici (via env pour la sécu)
  datasource: {
    url: env("DATABASE_URL"), // ex: postgresql://user:pass@localhost:5432/mydb
    // Si t'as une shadow DB pour tests : shadowUrl: env('SHADOW_DATABASE_URL')
  },
});
