// /Users/kianhongchee/Projects/currency-conversation-fe/lib/public-env.ts
import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url(),
});

const parsed = publicEnvSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});

if (!parsed.success) {
  const message = parsed.error.errors.map((error) => error.message).join("; ");
  throw new Error(`Public environment validation failed: ${message}`);
}

export const publicEnv = parsed.data;
