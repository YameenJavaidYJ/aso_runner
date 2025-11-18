import { defineConfig, env } from "prisma/config";
import { config } from "dotenv";

// Load .env file before Prisma config is evaluated
config();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    // url: env("DATABASE_URL"),
    url: "postgresql://neondb_owner:npg_eB5SazEXR1Ki@ep-curly-bonus-adit9hk1-pooler.c-2.us-east-1.aws.neon.tech/aso_runner_2?sslmode=require&channel_binding=require"
  },
});
