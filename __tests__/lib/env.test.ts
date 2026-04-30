// /Users/kianhongchee/Projects/currency-conversation-fe/__tests__/lib/env.test.ts
import { envSchema } from "@/lib/validations/env";

describe("env schema", () => {
  it("validates required variables", () => {
    const parsed = envSchema.safeParse({
      NODE_ENV: "test",
      NEXTAUTH_URL: "http://localhost:3000",
      NEXTAUTH_SECRET: "12345678901234567890123456789012",
      NEXT_PUBLIC_API_URL: "http://localhost:4000",
      INTERNAL_API_URL: "http://api:4000",
      DATABASE_URL: "postgresql://user:pass@localhost:5432/db",
      JWT_SECRET: "12345678901234567890123456789012",
      CORS_ORIGIN: "http://localhost:3000",
      REDIS_URL: "redis://:pass@localhost:6379",
      REDIS_PASSWORD: "pass",
    });
    expect(parsed.success).toBe(true);
  });
});
