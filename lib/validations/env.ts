// lib/validations/env.ts
import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]),
  NEXT_PUBLIC_INTERNAL_API_URL: z.string().url(),
  // NEXTAUTH_URL: z.string().url(),
  // NEXTAUTH_SECRET: z.string().min(32),
  // NEXT_PUBLIC_API_URL: z.string().url(),
  // DATABASE_URL: z.string().url(),
});

export type EnvSchema = z.infer<typeof envSchema>;
