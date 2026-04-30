// /Users/kianhongchee/Projects/currency-conversation-fe/lib/env.ts
import { envSchema, type EnvSchema } from "@/lib/validations/env";

const parsedEnv = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  INTERNAL_API_URL: process.env.INTERNAL_API_URL,
  DATABASE_URL: process.env.DATABASE_URL,
});

if (!parsedEnv.success) {
  const formattedErrors = parsedEnv.error.errors
    .map((err) => `${err.path.join(".")}: ${err.message}`)
    .join("; ");
  throw new Error(`Environment validation failed: ${formattedErrors}`);
}

export const env: EnvSchema = parsedEnv.data;
