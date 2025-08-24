import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './utils/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_Yd4UG3pFjESx@ep-old-meadow-adlf806z-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  },
});
