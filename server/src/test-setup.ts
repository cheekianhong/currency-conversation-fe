// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/test-setup.ts
Object.assign(process.env, {
  NODE_ENV: "test",
  PORT: "4000",
  DATABASE_URL: "postgresql://user:pass@localhost:5432/db",
  JWT_SECRET: "12345678901234567890123456789012",
  CORS_ORIGIN: "http://localhost:3000",
  REDIS_URL: "redis://:pass@localhost:6379",
  REDIS_PASSWORD: "pass",
});
