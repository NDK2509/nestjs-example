import { z } from 'zod';

export const envSchema = z.object({
  PORT: z.string().default('3000'),
  DATABASE_HOST: z.string(),
  DATABASE_PORT: z.string().transform((val) => parseInt(val, 10)),
  DATABASE_USER: z.string(),
  DATABASE_PASSWORD: z.string(),
  DATABASE_NAME: z.string(),
  JWT_SECRET: z.string(),
});

// 🔹 helper type for strongly typed access
export type EnvVars = z.infer<typeof envSchema>;
